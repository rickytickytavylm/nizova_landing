import { useState, useEffect, useRef, type FormEvent } from "react";
import { phone, tel } from "./content";

const url = import.meta.env.VITE_BOOKING_URL || "";
const privacy = import.meta.env.VITE_PRIVACY_URL || "";
const hours = [
  "В любое время",
  "Утром · 9–12",
  "Днём · 12–18",
  "Вечером · 18–21",
];
const initial = {
  name: "",
  phone: "",
  telegram: "",
  channel: "phone" as "phone" | "telegram",
  time: hours[0],
  consent: false,
};
function normalize(value: string, telegram: boolean) {
  if (telegram) {
    const handle = value.trim().replace(/^@/, "");
    return /^[a-z][a-z0-9_]{3,30}[a-z0-9]$/i.test(handle) ? "@" + handle : "";
  }
  if (!/^\+?[\d\s()–-]+$/.test(value.trim())) return "";
  const number = value.replace(/\D/g, "");
  if (/^[78]\d{10}$/.test(number) && !value.trim().startsWith("+8"))
    return "+7" + number.slice(1);
  if (/^\d{10}$/.test(number) && !value.trim().startsWith("+"))
    return "+7" + number;
  return value.trim().startsWith("+") && /^[1-69]\d{7,14}$/.test(number)
    ? "+" + number
    : "";
}
export function Booking({ close }: { close: () => void }) {
  const [data, set] = useState(initial);
  const [state, status] = useState<
    "edit" | "pending" | "error" | "preview" | "done"
  >("edit");
  const [invalid, flag] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const id = useRef("");
  const [preview, setPreview] = useState(!url);
  useEffect(() => {
    if (location.protocol === "file:") setPreview(true);
  }, []);
  const telegram = data.channel === "telegram";
  const contact = normalize(data[data.channel], telegram);
  const busy = state === "pending";
  function update(patch: Partial<typeof initial>) {
    set({ ...data, ...patch });
    id.current = "";
    flag(false);
    status("edit");
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    if (!contact) {
      flag(true);
      input.current?.focus();
      return;
    }
    if (!data.consent) return;
    if (preview || location.protocol === "file:") {
      status("preview");
      return;
    }
    status("pending");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      id.current ||= crypto.randomUUID();
      const response = await fetch(url, {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        signal: ctrl.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: id.current,
          name: data.name.trim(),
          channel: data.channel,
          contact,
          preferredTime: data.time,
          timezone: "Europe/Moscow",
          consent: true,
        }),
      });
      if (!response.ok || (await response.json())?.ok !== true) throw Error();
      set(initial);
      id.current = "";
      status("done");
    } catch {
      status("error");
    } finally {
      clearTimeout(timer);
    }
  }
  return (
    <div className="sheet">
      <button className="close" aria-label="Закрыть" onClick={close}>
        ×
      </button>
      <div className="doctor">
        <span aria-hidden="true" />
        Татьяна Низова
      </div>
      {state === "done" || state === "preview" ? (
        <div role="status" className="result">
          <h3>{state === "done" ? "Заявка отправлена" : "Заявка готова"}</h3>
          {state === "preview" ? (
            <>
              <p>
                {contact}
                <br />
                {data.time} · мск
              </p>
              <p>Это предпросмотр. Заявка никуда не отправлена.</p>
            </>
          ) : (
            <p>
              С вами свяжутся, чтобы согласовать время приёма. Дата встречи пока
              не подтверждена.
            </p>
          )}
          <button
            className="pill"
            onClick={() => {
              if (state === "done") close();
              status("edit");
            }}
          >
            {state === "done" ? "Готово" : "Вернуться к форме"}
          </button>
        </div>
      ) : (
        <>
          <h3>Заявка на приём</h3>
          <p>Как с вами связаться, чтобы подобрать время консультации?</p>
          <form onSubmit={submit} method="post">
            <fieldset disabled={busy}>
              <div className="choose" role="group" aria-label="Способ связи">
                {(["phone", "telegram"] as const).map((method) => (
                  <button
                    type="button"
                    key={method}
                    aria-pressed={data.channel === method}
                    onClick={() => update({ channel: method })}
                  >
                    {method === "phone" ? "По телефону" : "В Telegram"}
                  </button>
                ))}
              </div>
              <label>
                {telegram ? "Имя пользователя в Telegram" : "Номер телефона"}
                <input
                  key={data.channel}
                  ref={input}
                  type={telegram ? "text" : "tel"}
                  autoComplete={telegram ? "off" : "tel"}
                  spellCheck="false"
                  autoCapitalize="none"
                  maxLength={33}
                  placeholder={telegram ? "@username" : "+7 (___) ___-__-__"}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? "invalid" : undefined}
                  value={data[data.channel]}
                  onChange={(e) => update({ [data.channel]: e.target.value })}
                />
              </label>
              {invalid && (
                <div role="alert" id="invalid">
                  {telegram
                    ? "Введите @username из профиля Telegram"
                    : "Проверьте номер и код страны"}
                </div>
              )}
              <label>
                Как к вам обращаться? <span>Необязательно</span>
                <input
                  placeholder="Имя"
                  autoComplete="given-name"
                  maxLength={50}
                  value={data.name}
                  onChange={(e) => update({ name: e.target.value })}
                />
              </label>
              <label>
                Удобное время для связи <span>мск</span>
                <select
                  value={data.time}
                  onChange={(e) => update({ time: e.target.value })}
                >
                  {hours.map((hour) => (
                    <option key={hour}>{hour}</option>
                  ))}
                </select>
              </label>
              <label className="agree">
                <input
                  type="checkbox"
                  required
                  checked={data.consent}
                  onChange={(e) => update({ consent: e.target.checked })}
                />
                <span>
                  Соглашаюсь на{" "}
                  {privacy ? (
                    <a href={privacy} rel="noreferrer" target="_blank">
                      обработку персональных данных
                    </a>
                  ) : (
                    "обработку персональных данных"
                  )}{" "}
                  для связи по заявке
                </span>
              </label>
              {state === "error" && (
                <div role="alert">
                  Отправку не удалось подтвердить. Повторите попытку или
                  позвоните <a href={tel}>{phone}</a>.
                </div>
              )}
              <button className="pill" type="submit">
                {busy
                  ? "Отправляем…"
                  : preview
                    ? "Проверить заявку"
                    : "Отправить заявку"}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
              </button>
              {preview && (
                <div className="demo">Предпросмотр без отправки данных</div>
              )}
            </fieldset>
          </form>
        </>
      )}
    </div>
  );
}

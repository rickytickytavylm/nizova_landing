import { useEffect, useRef } from "react";
import { timeline } from "./content";

export function Education() {
  const track = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const node = track.current!;
    let frame = 0;
    function paint() {
      frame = 0;
      const offset = innerHeight * 0.54 - node.getBoundingClientRect().top;
      const items = Array.from(node.children) as HTMLElement[];
      const end = items.at(-1)!.offsetTop + 15;
      node.style.setProperty("--extent", end - 15 + "px");
      node.style.setProperty(
        "--read",
        Math.min(end - 15, Math.max(0, offset - 15)) + "px",
      );
      items.forEach((item) =>
        item.classList.toggle("reached", item.offsetTop + 15 <= offset),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(node);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    paint();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section className="wrap training" id="education">
      <div>
        <small>Профессиональный путь</small>
        <h2>Образование</h2>
        <p>От общей медицины и терапии к психиатрии и психотерапии.</p>
      </div>
      <ol ref={track}>
        {timeline.map(([year, title, place]) => (
          <li key={year}>
            <div>
              <time>{year}</time>
              <h3>{title}</h3>
              <p>{place}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const notes = [
  [
    "20 апреля 2022",
    "ПроДокторов",
    "Врач приветливый и дружелюбный, хорошее отношение к пациенту, соблюдение личных границ.",
  ],
  [
    "5 декабря 2025",
    "Докту",
    "Татьяна располагает к себе, и мне было легко открыться.",
  ],
  ["26 октября 2025", "Докту", "Мне помогла упорядочить все в голове."],
  ["15 июля 2022", "ПроДокторов", "Специалист ответила на все мои вопросы."],
  [
    "11 февраля 2018",
    "Докту",
    "Очень доброжелательная и внимательная, она уделила время…",
  ],
];
export function Reviews() {
  return (
    <section id="reviews" className="wrap voices">
      <small>Личный опыт</small>
      <h2>Отзывы пациентов</h2>
      <div className="notes">
        {notes.map(([date, source, quote], i) => (
          <figure key={date}>
            {i === 0 && (
              <div className="stars" aria-label="5 из 5">
                {Array.from({ length: 5 }, (_, k) => (
                  <svg
                    key={k}
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 1l3.4 7 7.6 1.1-5.5 5.4 1.3 7.5-6.8-3.6L5.2 22l1.3-7.5L1 9.1 8.6 8z" />
                  </svg>
                ))}
              </div>
            )}
            <blockquote>«{quote}»</blockquote>
            <figcaption>
              <span>{i === 3 ? "Приём терапевта" : "Пациент"}</span>
              <time>{date}</time>
            </figcaption>
            <div className="origin">{source}</div>
          </figure>
        ))}
      </div>
    </section>
  );
}
const groups = [
  [
    "Врач",
    ["about", "О Татьяне"],
    ["approach", "Подход"],
    ["education", "Образование"],
  ],
  [
    "Консультация",
    ["topics", "Направления"],
    ["visit", "Первая встреча"],
    ["reviews", "Отзывы"],
  ],
  ["Пациентам", ["faq", "Частые вопросы"], ["contact", "Запись на приём"]],
  ["Связь", ["phone", "По телефону"], ["telegram", "Через Telegram"]],
] as const;
export function Footer() {
  return (
    <footer>
      <div className="sitemap">
        {groups.map(([name, ...list]) => (
          <div key={name}>
            <h3>{name}</h3>
            {list.map(([id, text]) => (
              <a
                key={id}
                href={
                  id === "phone" || id === "telegram" ? "#contact" : "#" + id
                }
                onClick={() => document.getElementById("via-" + id)?.click()}
              >
                {text}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="signature">
        <a href="#top">Татьяна Низова</a>
        <a href="#top">Наверх ↑</a>
      </div>
      <p>
        Информация носит справочный характер. Имеются противопоказания.
        Необходима консультация специалиста.
      </p>
    </footer>
  );
}

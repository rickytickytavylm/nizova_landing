import { Coast } from "./Coast";
import { Booking } from "./Booking";
import { useEffect, useRef, useState } from "react";
import {
  profile,
  phone,
  tel,
  price,
  reviews,
  links,
  topics,
  steps,
  timeline,
  faq,
} from "./content";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={{ rotate: down ? "135deg" : undefined }}
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}
function External({ href, children }: { href: string; children: string }) {
  return (
    <a
      className="external"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <Arrow />
    </a>
  );
}
function List({ items }: { items: string[][] }) {
  return (
    <div>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <span />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function Education() {
  const [active, set] = useState(2);
  return (
    <section className="wrap training" id="education">
      <small>Квалификация</small>
      <h2>Образование</h2>
      <div className="years">
        <i aria-hidden="true" style={{ left: (active * 100) / 6 + "%" }} />
        {timeline.map(([year], i) => (
          <button key={year} aria-pressed={i === active} onClick={() => set(i)}>
            {year}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {timeline.map(([year, title, place], i) => (
          <div className="degree" key={year} hidden={i !== active}>
            <h3>{title}</h3>
            <p>{place}</p>
          </div>
        ))}
      </div>
      <noscript>
        {timeline.map((t) => (
          <p key={t[0]}>{t.join(" · ")}</p>
        ))}
      </noscript>
      <External href={profile}>Профиль на сайте клиники</External>
    </section>
  );
}
function Wave() {
  return (
    <svg className="wave" viewBox="0 0 800 480" fill="none" aria-hidden="true">
      {Array.from({ length: 50 }, (_, i) => (
        <path
          key={i}
          stroke="currentColor"
          strokeWidth="1.15"
          d={`M-20 ${200 + i * 4} C 240 ${-290 + i * 17} 400 ${780 - i * 17} 835 ${90 + i * 5}`}
        />
      ))}
    </svg>
  );
}
export default function App() {
  const booking = useRef<HTMLDialogElement>(null),
    menu = useRef<HTMLDialogElement>(null);
  function book() {
    booking.current?.showModal();
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.04 },
    );
    document
      .querySelectorAll("section:not(.hero), aside, article, .fee")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const nav = links.map(([id, text]) => (
    <a key={id} href={"#" + id} onClick={() => menu.current?.close()}>
      {text}
    </a>
  ));
  const cta = (
    <a
      className="pill"
      href="#contact"
      onClick={(e) => {
        e.preventDefault();
        book();
      }}
    >
      Оставить заявку <Arrow />
    </a>
  );
  return (
    <>
      <main>
        <section className="hero" id="top">
          <header>
            <a href="#top" className="brand">
              Татьяна Низова
            </a>
            <nav>{nav}</nav>
            <button className="menu" onClick={() => menu.current?.showModal()}>
              Меню <i />
            </button>
          </header>
          <picture>
            <source
              media="(max-aspect-ratio: 11/10), (max-width: 760px)"
              srcSet="./nizova-mobile.webp"
            />
            <img
              fetchPriority="high"
              src="./nizova-desktop.webp"
              alt="Врач-психиатр Татьяна Александровна Низова"
            />
          </picture>
          <div className="intro">
            <h1>
              <span className="sr">Татьяна Низова — </span>Врач-психиатр <br />и
              психотерапевт
            </h1>
            {cta}
          </div>
          <a className="scroll" href="#about">
            <span>О враче</span>
            <Arrow down />
          </a>
        </section>
        <section id="about">
          <Coast />
          <div className="bio">
            <small>О враче</small>
            <div>
              <h2>
                Татьяна <br />
                Александровна <br />
                Низова
              </h2>
              <p className="lead">
                Врач-психиатр и психотерапевт с подготовкой в области терапии и
                наркологии.
              </p>
              <p>
                После интернатуры по терапии Татьяна Александровна окончила
                ординатуру по психиатрии, затем прошла переподготовку по
                психотерапии и психиатрии-наркологии.
              </p>
              <a className="external" href="#education">
                Образование и квалификация <Arrow down />
              </a>
            </div>
          </div>
        </section>
        <section className="wrap split sky" id="topics">
          <div>
            <small>Направления</small>
            <h2>
              С чем можно <br />
              обратиться
            </h2>
            <p>
              Для первого разговора достаточно описать, что изменилось в вашей
              жизни.
            </p>
          </div>
          <List items={topics} />
        </section>
        <section id="visit" className="wrap">
          <small>Первая встреча</small>
          <h2>Как проходит консультация</h2>
          <div className="steps">
            {steps.map(([title, text], i) => (
              <article key={title}>
                <b>0{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="approach wrap">
          <Wave />
          <div>
            <small>Подход</small>
            <h2>
              Что важно <br />
              именно вам?
            </h2>
            <p>
              «Хочу снова ездить в метро» или «Хочу просыпаться отдохнувшим» — с
              таких конкретных целей удобно начать разговор о помощи.
            </p>
            <p>
              Татьяна Александровна изучала когнитивно-поведенческую терапию.
              Один из вопросов этого подхода — как связаны мысли, чувства и
              поступки в конкретной ситуации.
            </p>
          </div>
        </section>
        <Education />
        <section className="wrap split pricing" id="fees">
          <div>
            <small>Очный приём · Руза</small>
            <h2>
              Стоимость <br />
              консультации
            </h2>
            {cta}
          </div>
          <div>
            <h3>Приём психотерапевта</h3>
            <div className="fee">
              Первичный <strong>5 000 ₽</strong>
            </div>
            <div className="fee">
              Повторный <strong>3 500 ₽</strong>
            </div>
            <p>
              Цены из общего прайса «РузМед». Точную стоимость приёма у Татьяны
              Александровны и его продолжительность уточните при записи.
            </p>
            <External href={price}>Прайс клиники</External>
          </div>
        </section>
        <aside className="wrap quote">
          <small>Отзывы пациентов</small>
          <blockquote>
            «Врач внимательно выслушала, выписала нужные препараты. Лечение буду
            продолжать у этого специалиста».
          </blockquote>
          <p>20 апреля 2022 · ПроДокторов</p>
          <External href={reviews}>Читать отзывы полностью</External>
        </aside>
        <section className="wrap split" id="faq">
          <div>
            <small>Перед приёмом</small>
            <h2>
              Частые <br />
              вопросы
            </h2>
          </div>
          <List items={faq} />
        </section>
        <section className="wrap contact" id="contact">
          <small>Запись на консультацию</small>
          <h2>Записаться на приём</h2>
          <p>
            Оставьте контакт, чтобы согласовать дату и время консультации с
            Татьяной Низовой.
          </p>
          {cta}
          <noscript>
            Для формы включите JavaScript или позвоните в регистратуру.
          </noscript>
          <p>
            Регистратура «РузМед» · <a href={tel}>{phone}</a>
            <br />
            Руза, ул. Федеративная, 7А
          </p>
        </section>
      </main>
      <footer>
        <span>
          Информация носит справочный характер. Имеются противопоказания.
          Необходима консультация специалиста.
        </span>
        <a href="#top">Наверх ↑</a>
      </footer>
      <dialog ref={menu} aria-label="Меню">
        <button
          className="close"
          aria-label="Закрыть"
          onClick={() => menu.current?.close()}
        >
          ×
        </button>
        <nav>{nav}</nav>
      </dialog>
      <dialog
        ref={booking}
        className="booking"
        aria-label="Заявка на приём"
        onClick={(e) => {
          if (e.target === e.currentTarget) booking.current?.close();
        }}
      >
        <Booking close={() => booking.current?.close()} />
      </dialog>
    </>
  );
}

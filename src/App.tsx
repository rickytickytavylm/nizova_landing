import { Education, Reviews, Footer } from "./Sections";
import { Library } from "./Library";
import { Booking } from "./Booking";
import { useEffect, useRef } from "react";
import { links, topics, steps, timeline, faq } from "./content";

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
  const menu = useRef<HTMLDialogElement>(null);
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
      .querySelectorAll("section:not(.hero), aside, article, figure")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const nav = links.map(([id, text]) => (
    <a key={id} href={"#" + id} onClick={() => menu.current?.close()}>
      {text}
    </a>
  ));
  const cta = (
    <a className="pill" href="#contact">
      Записаться на приём <Arrow />
    </a>
  );
  return (
    <>
      <main>
        <section className="hero" id="top">
          <header>
            <a
              href="#top"
              className="brand"
              aria-label="Татьяна Низова — в начало страницы"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 156 92"
                role="img"
                aria-label="ТА"
              >
                <path
                  fill="#fff"
                  fillRule="evenodd"
                  d="M0 0H107L156 92H135L124 71H80L69 92H39V19H0V0ZM58 19V73L86 19H58ZM89 54H115L102 29L89 54Z"
                />
              </svg>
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
          <Library />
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
        <section id="approach" className="approach wrap">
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
        <Reviews />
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
          <div>
            <small>Личная консультация</small>
            <h2>
              Записаться
              <br />
              на приём
            </h2>
            <p>
              Выберите удобный способ связи. С вами свяжутся, чтобы обсудить
              формат встречи и согласовать время.
            </p>
            <p>
              В заявке достаточно оставить контакт. О том, что вас беспокоит,
              можно рассказать на самой встрече.
            </p>
          </div>
          <Booking />
          <noscript>Для отправки заявки включите JavaScript.</noscript>
        </section>
      </main>
      <Footer />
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
    </>
  );
}

import { useEffect, useRef, useState } from "react";
const strips = [
  [6, 10, 2, 13],
  [16, 1, 11, 15],
  [13, 2, 10, 6],
  [15, 1, 16, 11],
];
export function Library() {
  const root = useRef<HTMLDivElement>(null);
  const [paused, set] = useState(false);
  const [visible, show] = useState(false);
  const [reduced, reduce] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => reduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div
      ref={root}
      className={"study" + (visible && !paused && !reduced ? " running" : "")}
    >
      <div className="plane" aria-hidden="true">
        {strips.map((strip, i) => (
          <div className="strip" key={i}>
            {[0, 1].map((n) => (
              <div key={n}>
                {strip.map((id) => (
                  <span className={"study-" + id} key={id} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      {!reduced && (
        <button
          type="button"
          className="stop"
          aria-label={
            paused
              ? "Продолжить движение фотографий"
              : "Приостановить движение фотографий"
          }
          onClick={() => set(!paused)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={paused ? "M4 2L14 8 4 14Z" : "M4 2h3v12H4zM9 2h3v12H9z"} />
          </svg>
        </button>
      )}
    </div>
  );
}

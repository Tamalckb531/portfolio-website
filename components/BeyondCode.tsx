
const interests = [
  {
    number: "01",
    title: "Mathematics",
    description:
      "Drawn to abstract ideas, elegant proofs, and the mathematics behind how our world works.",
    detail: "THE LANGUAGE OF LOGIC",
  },
  {
    number: "02",
    title: "Music",
    description:
      "Playing acoustic guitar for 7 years and exploring classical singing since childhood.",
    detail: "MY CREATIVE SIDE",
  },
  {
    number: "03",
    title: "Reading",
    description:
      "Books on philosophy, politics, and science constantly challenge how I see the world.",
    detail: "ALWAYS LEARNING",
  },
  {
    number: "04",
    title: "The Universe",
    description:
      "Fascinated by the mysteries of existence, time, and the deeper principles behind reality.",
    detail: "QUESTIONS WITHOUT LIMITS",
  },
];

export default function BeyondCode() {
  return (
    <section id="beyond-code">
      <h2 className="section-title">Beyond the Code</h2>

      <p className="px-6 py-5 text-[15px] leading-relaxed text-muted">
        There is more to me than programming. These are some of the things
        that keep me curious, creative, and constantly exploring.
      </p>

      <div className="grid gap-px border-y border-line sm:grid-cols-2 ">
        {interests.map((item) => (
          <article
            key={item.number}
            className="group p-6 hover:bg-(--hover)"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-xs text-soft">
                {item.number}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-soft">
                {item.detail}
              </span>
            </div>

            <h3 className="mb-2 text-xl font-medium text-fg transition-transform group-hover:translate-x-1">
              {item.title}
            </h3>

            <p className="text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      <p className="px-6 py-5 text-right font-mono text-[11px] tracking-wider text-soft">
        CURIOSITY NEVER STOPS.
      </p>
    </section>
  );
}

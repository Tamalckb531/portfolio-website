
"use client";

import { useState } from "react";
import { skillIcons, stackGroups } from "@/lib/data";


function SkillCard({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const slug = skillIcons[name];

  return (
    <div className="group flex items-center gap-3 rounded-lg border border-line bg-card px-4 py-3 transition-all duration-200 hover:border-fg/40 hover:bg-fg/[0.03]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center">
        {slug && !failed ? (
          <img
            src={`https://cdn.simpleicons.org/${slug}`}
            alt=""
            onError={() => setFailed(true)}
            className="h-6 w-6 object-contain opacity-65 grayscale transition-all group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <span className="font-mono text-lg text-muted">
            {name.charAt(0)}
          </span>
        )}
      </div>

      <span className="font-mono text-[12px] text-muted transition-colors group-hover:text-fg">
        {name}
      </span>
    </div>
  );
}

export default function TechStack() {
  const groups = Object.keys(stackGroups);
  const [g, setG] = useState("Languages");

  const items =
    g === "All" ? Object.values(stackGroups).flat() : stackGroups[g];

  return (
    <section id="stack">
      <h2 className="section-title">Tech Stack</h2>

      <div
        role="group"
        aria-label="Filter tech stack"
        className="flex flex-wrap gap-2 px-6 pt-5"
      >
        {["All", ...groups].map((x) => (
          <button
            key={x}
            onClick={() => setG(x)}
            aria-pressed={g === x}
            className={`rounded-md border px-3 py-1 text-[13px] transition-colors ${
              g === x
                ? "border-fg bg-fg text-bg"
                : "border-line text-muted hover:text-fg"
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 px-6 py-6 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((t) => (
          <SkillCard key={t} name={t} />
        ))}
      </div>
    </section>
  );
}

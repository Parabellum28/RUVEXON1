"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

export default function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [active, setActive] = useState<number | null>(0);
  return <div className="accordion-list">{items.map((item, index) => {
    const expanded = active === index;
    return <article className={`accordion-item ${expanded ? "expanded" : ""}`} key={item.question}>
      <h3><button aria-expanded={expanded} onClick={() => setActive(expanded ? null : index)}>{item.question}<span><ArrowDown size={17} /></span></button></h3>
      <div className="accordion-answer" hidden={!expanded}><p>{item.answer}</p></div>
    </article>;
  })}</div>;
}

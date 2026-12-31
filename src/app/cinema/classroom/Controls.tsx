"use client";

import { useState } from "react";
import s from "./classroom.module.css";

export function Check({ question, choices, correct, why }: {
  question: string; choices: string[]; correct: number; why: string;
}) {
  const [answer, select] = useState<number>();
  return <fieldset className={s.check}>
    <legend>{question}</legend>
    {choices.map((choice, i) => <button key={choice} type="button" aria-pressed={answer === i}
      onClick={() => select(i)}>{i ? "B" : "A"} · {choice}</button>)}
    <div role="status">
      {answer !== undefined && <p><strong>{answer === correct ? "Correct." : "Look again."}</strong> {why}</p>}
    </div>
  </fieldset>;
}

export function PrintEdition({ id }: { id: string }) {
  function print(edition: string) {
    const pathway = document.getElementById(id);
    if (!pathway) return;
    pathway.dataset.print = edition;
    window.addEventListener("afterprint", () => { delete pathway.dataset.print; }, { once: true });
    window.print();
  }
  return <>
    <button onClick={() => print("student")}>Print handouts</button>
    <button onClick={() => print("key")}>Print answer key</button>
  </>;
}

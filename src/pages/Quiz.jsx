import { useState } from "react";
import { Button, Eyebrow } from "../components/ui";
import { quizQuestions } from "../data/quizQuestions";
import { useQuizStore } from "../store/stores";
export default function Quiz() {
  const [step, setStep] = useState(0),
    answers = useQuizStore((s) => s.answers),
    setAnswer = useQuizStore((s) => s.setAnswer);
  const done = step === quizQuestions.length;
  if (done) {
    const values = Object.values(answers),
      slug =
        values.filter(
          (x) =>
            x.includes("solitude") ||
            x.includes("Stillness") ||
            x.includes("intimate"),
        ).length >= 2
          ? "human"
          : values.filter(
                (x) =>
                  x.includes("contradiction") ||
                  x.includes("definition") ||
                  x.includes("magnetic"),
              ).length >= 2
            ? "duality"
            : "ascension";
    const names = {
      ascension: "The Ascension",
      human: "The Human",
      duality: "The Duality",
    };
    return (
      <main className="flex min-h-screen items-center justify-center px-5 pt-20 text-center">
        <div>
          <Eyebrow>Your identity, interpreted</Eyebrow>
          <h1 className="font-display text-7xl">{names[slug]}</h1>
          <p className="mx-auto my-7 max-w-md text-sm leading-7 text-ivory/70">
            Your answers point toward a composition that holds ambition without
            performance. Enter the collection and meet its forms.
          </p>
          <Button to={`/collections/${slug}`}>Reveal the collection</Button>
        </div>
      </main>
    );
  }
  const q = quizQuestions[step],
    selected = answers[q.id];
  return (
    <main className="min-h-screen px-5 pb-20 pt-36">
      <div className="mx-auto max-w-2xl">
        <div className="mb-16">
          <div className="mb-3 flex justify-between text-[10px] uppercase tracking-wider text-ivory/70">
            <span>Scent finder</span>
            <span>{step + 1} / 4</span>
          </div>
          <div className="h-1 bg-ivory/10">
            <div
              className="h-full bg-gold transition-all"
              style={{ width: `${(step + 1) * 25}%` }}
            />
          </div>
        </div>
        <Eyebrow>Question {step + 1}</Eyebrow>
        <h1 className="font-display text-5xl md:text-7xl">{q.question}</h1>
        <div className="mt-10 grid gap-3">
          {q.options.map((o) => (
            <button
              key={o}
              onClick={() => setAnswer(q.id, o)}
              aria-pressed={selected === o}
              className={`border p-5 text-left font-display text-2xl transition ${selected === o ? "border-gold bg-gold/10 text-gold" : "border-ivory/15 hover:border-gold/60"}`}
            >
              {o}
            </button>
          ))}
        </div>
        <div className="mt-10 flex justify-between">
          <button
            disabled={!step}
            onClick={() => setStep(step - 1)}
            className="text-xs uppercase tracking-wider disabled:opacity-30"
          >
            Back
          </button>
          <button
            disabled={!selected}
            onClick={() => setStep(step + 1)}
            className="bg-gold px-8 py-3 text-xs uppercase tracking-wider text-obsidian disabled:opacity-30"
          >
            {step === 3 ? "See my result" : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}

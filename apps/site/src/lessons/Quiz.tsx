import { Alert, Button, LimiaProvider, Radio, RadioGroup } from "@limia-ds/react";
import { type FormEvent, useState } from "react";
import type { QuizStrings } from "./strings";

interface QuizProps {
  strings: QuizStrings;
  locale: string;
  /** Fired once, on the first right answer. The progress bar listens to it. */
  completeEvent: string;
}

type Result = "right" | "wrong" | null;

/**
 * One multiple-choice question with feedback that explains, right or wrong.
 * Works with the keyboard alone: arrows choose, Enter checks.
 */
export function Quiz({ strings, locale, completeEvent }: QuizProps) {
  const [answer, setAnswer] = useState<string>();
  const [result, setResult] = useState<Result>(null);
  const [checked, setChecked] = useState<string>();
  const [missing, setMissing] = useState(false);

  const check = (event: FormEvent) => {
    event.preventDefault();
    if (!answer) {
      setMissing(true);
      setResult(null);
      return;
    }
    const right = answer === strings.answer;
    setChecked(answer);
    setResult(right ? "right" : "wrong");
    if (right) window.dispatchEvent(new CustomEvent(completeEvent));
  };

  const explanation = strings.options.find((option) => option.value === checked)?.explain ?? strings.wrong;

  return (
    <LimiaProvider locale={locale}>
      <form className="quiz" onSubmit={check} noValidate>
        <p className="quiz__eyebrow" aria-hidden="true">{strings.legend}</p>
        <RadioGroup
          label={strings.question}
          value={answer ?? ""}
          onChange={(value) => {
            setAnswer(value);
            setMissing(false);
          }}
          error={missing ? strings.chooseFirst : undefined}
        >
          {strings.options.map((option) => (
            <Radio key={option.value} value={option.value}>{option.label}</Radio>
          ))}
        </RadioGroup>
        <div>
          <Button type="submit" variant="primary">{strings.check}</Button>
        </div>
        {/* Always in the page, so screen readers announce what appears in it. */}
        <div aria-live="polite">
          {result === "right" && <Alert tone="success" title={strings.rightTitle}>{strings.right}</Alert>}
          {result === "wrong" && <Alert tone="warning" title={strings.wrongTitle}>{explanation}</Alert>}
        </div>
      </form>
    </LimiaProvider>
  );
}

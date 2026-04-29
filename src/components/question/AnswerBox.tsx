import { useState } from "react";

export default function AnswerBox() {
  const [answer, setAnswer] = useState("");

  return (
    <textarea
      value={answer}
      onChange={(e) => setAnswer(e.target.value)}
      className="w-full rounded-md border border-slate-300 p-3 text-sm focus:border-sky-500 focus:outline-none"
      rows={6}
      placeholder="Write your answer..."
    />
  );
}

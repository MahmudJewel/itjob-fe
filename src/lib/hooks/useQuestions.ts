import { useEffect, useState } from 'react';

export function useQuestions() {
  const [questions, setQuestions] = useState<string[]>([]);

  useEffect(() => {
    setQuestions(['Sample question']);
  }, []);

  return { questions };
}

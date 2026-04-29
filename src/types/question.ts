export type Question = {
  id: string;
  title: string;
  description?: string;
  type: "mcq" | "true-false" | "descriptive";
};

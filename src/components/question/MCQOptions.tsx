type Props = {
  options: string[];
};

export default function MCQOptions({ options }: Props) {
  return (
    <ul className="space-y-2">
      {options.map((option) => (
        <li key={option} className="rounded border bg-white p-3 text-sm">
          {option}
        </li>
      ))}
    </ul>
  );
}

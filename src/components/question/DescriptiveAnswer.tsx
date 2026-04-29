type Props = {
  answer: string;
};

export default function DescriptiveAnswer({ answer }: Props) {
  return <p className="rounded border bg-white p-3 text-sm">{answer}</p>;
}

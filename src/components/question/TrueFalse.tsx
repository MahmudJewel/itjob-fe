type Props = {
  value?: boolean | null;
};

export default function TrueFalse({ value = null }: Props) {
  return (
    <div className="text-sm">
      Selected:{" "}
      <span className="font-semibold">
        {value === null ? "Not answered" : value ? "True" : "False"}
      </span>
    </div>
  );
}

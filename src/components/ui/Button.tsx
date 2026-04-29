import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Props = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>;

export default function Button({ children, className = "", ...props }: Props) {
  return (
    <button
      className={`rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

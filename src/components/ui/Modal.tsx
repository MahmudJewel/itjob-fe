import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  open: boolean;
  title?: string;
}>;

export default function Modal({ open, title, children }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow">
        {title ? <h3 className="mb-3 text-lg font-semibold">{title}</h3> : null}
        {children}
      </div>
    </div>
  );
}

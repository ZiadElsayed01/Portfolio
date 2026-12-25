import type { InputHTMLAttributes, ReactNode } from "react";

/** A filled field whose ember line draws itself across while it is being typed in. */
export function LoginField({
  label,
  id,
  action,
  note,
  ...input
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
  /** A control inside the field, such as showing the password. */
  action?: ReactNode;
  note?: string | undefined;
}) {
  return (
    <div className="group">
      <label
        htmlFor={id}
        className="text-sm font-medium text-muted-foreground transition-colors group-focus-within:text-foreground"
      >
        {label}
      </label>
      <div className="relative mt-1.5 flex items-center overflow-hidden rounded-xl bg-muted transition-shadow group-focus-within:shadow-raise">
        <input
          {...input}
          id={id}
          aria-describedby={note ? `${id}-note` : undefined}
          className="h-12 w-full min-w-0 bg-transparent px-4 text-base outline-none disabled:opacity-60"
        />
        {action}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-focus-within:scale-x-100"
        />
      </div>
      {note ? (
        <p id={`${id}-note`} className="mt-1.5 text-xs text-muted-foreground">
          {note}
        </p>
      ) : null}
    </div>
  );
}

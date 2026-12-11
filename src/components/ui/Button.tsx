import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "ghost";
  href?: string;
  download?: boolean;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}

const base =
  "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold border-[1.5px] border-ink transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 cursor-pointer";

const variants = {
  primary: "bg-accent text-[#111] shadow-[3px_3px_0_var(--color-shadow)] hover:shadow-[5px_5px_0_var(--color-shadow)] active:shadow-none",
  ghost: "bg-surface text-text hover:shadow-[3px_3px_0_var(--color-shadow)]",
};

// Exposed so other link components (e.g. react-scroll Link) can look like a Button
// eslint-disable-next-line react-refresh/only-export-components
export const buttonClasses = (variant: "primary" | "ghost" = "primary") => `${base} ${variants[variant]}`;

function Button({ children, variant = "primary", href, download, external, onClick, className = "" }: ButtonProps) {
  const cls = `${buttonClasses(variant)} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export default Button;

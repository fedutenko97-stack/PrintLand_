import { motion } from "framer-motion";
import { ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

function cx(...cls: (string|false|undefined)[]) { return cls.filter(Boolean).join(" "); }

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ children, variant="primary", size="md", loading, ...rest }: Props) {
  const base = "btn focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";
  const v = variant==="primary"
    ? ""
    : variant==="ghost" ? "bg-transparent border border-[var(--border)] text-[var(--text)]"
    : "bg-transparent border border-[var(--accent-2)] text-[var(--text)]";
  const s = size==="sm" ? "px-3 py-2 text-sm" : size==="lg" ? "px-5 py-3 text-base" : "";
  return (
    <motion.button
      whileHover={{ y: -1, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={cx(base, v, s, loading && "opacity-70 pointer-events-none")}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

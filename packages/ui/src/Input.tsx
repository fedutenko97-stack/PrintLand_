import { forwardRef, InputHTMLAttributes, ReactNode } from "react";
type Props = InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode; error?: ReactNode; };
export default forwardRef<HTMLInputElement, Props>(function Input({ label, error, ...props }, ref) {
  return (
    <label style={{display:"grid", gap:6}}>
      {label && <span style={{fontWeight:600}}>{label}</span>}
      <input ref={ref} className="input" {...props} />
      {error && <span style={{color:"#fca5a5", fontSize:12}}>{error}</span>}
    </label>
  );
});

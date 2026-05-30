export default function SectionLabel({ children, className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-slate-500 ${className}`}
    >
      <span className="h-px w-8 bg-gradient-to-r from-[#2EA84E] to-[#1B6FB0]" />
      {children}
    </div>
  );
}

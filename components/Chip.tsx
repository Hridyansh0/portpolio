export default function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-widest text-faint border border-borderStrong rounded-full px-3 py-1">
      {children}
    </span>
  );
}

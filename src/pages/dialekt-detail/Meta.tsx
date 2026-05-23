export function Meta({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="px-3 py-2 rounded-xl bg-white/15 backdrop-blur-sm">
      <div className="font-bold text-base">{value}</div>
      <div className="text-[10px] uppercase tracking-[.1em] opacity-80">{label}</div>
    </div>
  );
}

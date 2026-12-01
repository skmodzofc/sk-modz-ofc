export default function Logo({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/15 font-extrabold tracking-tight backdrop-blur-sm ${
        small ? "px-3 py-1 text-sm" : "px-4 py-1.5 text-lg"
      }`}
    >
      <span className="text-magenta">SK MODZ</span>
      <span className="text-emerald-400">OFC</span>
    </span>
  );
}

export default function Logo({ className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-2xl shadow">
        🌾
      </span>
      <span className="text-2xl font-bold text-green-700">Farmer Weather</span>
    </div>
  );
}
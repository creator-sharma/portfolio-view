export default function SkillCard({ title, items }) {
  return (
    <div className="card p-6">
      <h3 className="mb-4 text-xl font-bold text-white">{title}</h3>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

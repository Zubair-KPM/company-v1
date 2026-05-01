const stats = [
  { value: "100%", label: "Client-First Approach", icon: "🤝" },
  { value: "15+", label: "Global Clients", icon: "📍" },
  { value: "24h", label: "Quote Turnaround", icon: "⚡" },
  { value: "Global", label: "Project Reach", icon: "🌍" },
];

export default function StatsBar() {
  return (
    <section className="relative -mt-16 z-10 mx-auto max-w-6xl px-4">
      <div className="grid grid-cols-2 gap-4 rounded-2xl bg-card p-6 shadow-xl md:grid-cols-4 md:gap-8 md:p-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-3xl">{stat.icon}</div>
            <div className="mt-2 text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

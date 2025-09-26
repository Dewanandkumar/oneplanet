import type { Route } from "./+types/home";

export function Section({ title, description }: { title: string; description: string }) {
  return (
    <section className="container mx-auto px-6 py-16">
      <div className="glass-panel p-8 text-white">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="mt-3 text-gray-200">{description}</p>
      </div>
    </section>
  );
}



import ProjectCard from "../../components/ProjectCard";

export default function ProjectsPage() {
  return (
    <section className="max-w-6xl mx-auto px-8 py-20">
      <h2 className="text-4xl font-bold text-center mb-10 text-pink-400">All Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProjectCard title="Portfolio" desc="Personal website built with Next.js & Tailwind." />
        <ProjectCard title="E-commerce UI" desc="Minimal shopping website design." />
        <ProjectCard title="Blog Page" desc="Clean blog layout using markdown posts." />
      </div>
    </section>
  );
}

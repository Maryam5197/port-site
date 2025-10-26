import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard title="Creative Portfolio" desc="A modern, animated portfolio design." />
          <ProjectCard title="AI Landing Page" desc="Stylish landing page with smooth transitions." />
          <ProjectCard title="Business Website" desc="Elegant agency website built with Next.js." />
        </div>
      </section>
    </div>
  );
}

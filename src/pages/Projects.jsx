import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const productionProjects = projects.filter((project) =>
    project.status.includes("Private"),
  );

  const sampleProjects = projects.filter((project) =>
    project.status.includes("Sample"),
  );

  return (
    <section className="container-padding mx-auto max-w-7xl py-20">
      <SectionTitle
        label="Projects"
        title="Selected work"
        description="These projects show my experience across React/Vite frontends, Django backends, Flutter mobile applications, and public sample demos."
      />

      <div className="mb-16">
        <h3 className="mb-6 text-2xl font-black text-white">
          Production Experience
        </h3>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {productionProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-6 text-2xl font-black text-white">
          Public Sample Demos
        </h3>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sampleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

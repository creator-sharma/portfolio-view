import { Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Server,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import SkillCard from "../components/SkillCard";
import { projects } from "../data/projects";
import { skills } from "../data/skills";

export default function Home() {
  return (
    <>
      <section className="container-padding mx-auto grid max-w-7xl items-center gap-12 py-24 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Full-Stack Developer
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl">
            Building production-ready{" "}
            <span className="gradient-text">web and mobile apps.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            I build React/Vite frontends, Django backends, and Flutter mobile
            apps for Android and iOS. My work includes production applications,
            API integrations, responsive user interfaces, and deployment-ready
            systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/projects" className="btn-primary">
              View Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>

            <Link to="/contact" className="btn-secondary">
              Contact Me
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="card p-8"
        >
          <div className="grid gap-5">
            <FeatureCard
              icon={<Code2 />}
              title="Frontend"
              text="React, Vite, JavaScript, Tailwind CSS, responsive UI, and clean component structure."
            />

            <FeatureCard
              icon={<Server />}
              title="Backend"
              text="Django, Django REST Framework, APIs, databases, authentication, and deployment."
            />

            <FeatureCard
              icon={<Smartphone />}
              title="Mobile"
              text="Flutter apps for Android and iOS connected to Django APIs."
            />

            <FeatureCard
              icon={<ShieldCheck />}
              title="Professional Practice"
              text="Private company code stays confidential. Public demos are self-created sample projects."
            />
          </div>
        </motion.div>
      </section>

      <section className="container-padding mx-auto max-w-7xl py-20">
        <SectionTitle
          label="Skills"
          title="Tech stack I work with"
          description="A practical stack focused on building and shipping real applications."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <SkillCard
              key={skill.title}
              title={skill.title}
              items={skill.items}
            />
          ))}
        </div>
      </section>

      <section className="container-padding mx-auto max-w-7xl py-20">
        <SectionTitle
          label="Featured Work"
          title="Production experience and public demos"
          description="A mix of private production work summaries and public sample projects that demonstrate my frontend and full-stack development skills."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 5).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
      <div className="mb-4 inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
        {icon}
      </div>

      <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>

      <p className="leading-7 text-slate-400">{text}</p>
    </div>
  );
}

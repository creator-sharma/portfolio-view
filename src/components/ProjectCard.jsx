import { ExternalLink, Code2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="card flex h-full flex-col overflow-hidden"
    >
      <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-950 p-6">
        <div className="flex h-full flex-col justify-between">
          {project.status && (
            <span className="w-fit rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
              {project.status}
            </span>
          )}

          <h3 className="text-2xl font-black text-white">{project.title}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-5 text-slate-400">{project.description}</p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto flex gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-cyan-300"
            >
              <Code2 className="h-4 w-4" />
              Code
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-cyan-300"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

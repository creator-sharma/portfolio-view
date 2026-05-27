import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";
import { skills } from "../data/skills";

export default function About() {
  return (
    <section className="container-padding mx-auto max-w-7xl py-20">
      <SectionTitle
        label="About"
        title="Full-stack developer with production experience"
        description="I work across frontend, backend, and mobile development, building applications that are not just demos but deployed and used in production."
      />

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card p-8">
          <h3 className="mb-4 text-2xl font-bold text-white">Who I am</h3>

          <div className="space-y-5 leading-8 text-slate-400">
            <p>
              I am a full-stack developer experienced in building
              production-ready web and mobile applications using React, Vite,
              Django, Django REST Framework, and Flutter.
            </p>

            <p>
              I have worked on Django-backed web applications with React/Vite
              frontends, as well as Flutter apps for Android and iOS connected
              to Django APIs.
            </p>

            <p>
              My focus is on clean UI, scalable backend APIs, practical
              deployment, maintainable code, and building applications that
              solve real business problems.
            </p>

            <p>
              For confidentiality, company source code and private business
              logic are not shared publicly. Instead, this portfolio includes
              self-created sample demos that represent my frontend and
              full-stack development skills.
            </p>
          </div>
        </div>

        <div className="card p-8">
          <h3 className="mb-4 text-2xl font-bold text-white">Experience</h3>

          <div className="space-y-6">
            <TimelineItem
              title="React + Django Web Apps"
              text="Built production web interfaces connected to Django REST APIs, including authentication flows, API integration, responsive layouts, and deployment-ready frontend structure."
            />

            <TimelineItem
              title="Flutter + Django Mobile Apps"
              text="Built mobile frontend screens and user flows for Android/iOS apps connected to Django backend APIs."
            />

            <TimelineItem
              title="Django Backend Development"
              text="Created backend systems with APIs, models, authentication, database workflows, admin features, and production deployment."
            />
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <SkillCard
            key={skill.title}
            title={skill.title}
            items={skill.items}
          />
        ))}
      </div>
    </section>
  );
}

function TimelineItem({ title, text }) {
  return (
    <div className="border-l border-cyan-400 pl-5">
      <h4 className="font-bold text-white">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

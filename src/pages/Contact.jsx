import { Code2, User, Mail, MapPin } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

export default function Contact() {
  return (
    <section className="container-padding mx-auto max-w-7xl py-20">
      <SectionTitle
        label="Contact"
        title="Let’s build something"
        description="Reach out for frontend, backend, full-stack, or mobile app development work."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card p-8">
          <h3 className="mb-6 text-2xl font-bold text-white">
            Contact details
          </h3>

          <div className="space-y-5">
            <ContactItem
              icon={<Mail />}
              label="Email"
              value="yourmail@example.com"
              href="mailto:yourmail@example.com"
              external={false}
            />

            <ContactItem
              icon={<Code2 />}
              label="GitHub"
              value="github.com/yourusername"
              href="https://github.com/yourusername"
              external
            />

            <ContactItem
              icon={<User />}
              label="LinkedIn"
              value="linkedin.com/in/yourusername"
              href="https://linkedin.com/in/yourusername"
              external
            />

            <ContactItem icon={<MapPin />} label="Location" value="India" />
          </div>
        </div>

        <form
          className="card p-8"
          action="https://formspree.io/f/your-form-id"
          method="POST"
        >
          <h3 className="mb-6 text-2xl font-bold text-white">Send a message</h3>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Name</label>
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Email</label>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Message
              </label>
              <textarea
                name="message"
                rows="5"
                required
                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              ></textarea>
            </div>

            <button type="submit" className="btn-primary w-full">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, value, href, external }) {
  const content = (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-cyan-400/60">
      <div className="text-cyan-300">{icon}</div>

      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="font-semibold text-slate-200">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="block"
      >
        {content}
      </a>
    );
  }

  return content;
}

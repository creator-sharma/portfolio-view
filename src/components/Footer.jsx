import { Code2, User, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8">
      <div className="container-padding mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-400 md:flex-row">
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code2 className="h-5 w-5 hover:text-cyan-300" />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <User className="h-5 w-5 hover:text-cyan-300" />
          </a>

          <a href="mailto:yourmail@example.com" aria-label="Email">
            <Mail className="h-5 w-5 hover:text-cyan-300" />
          </a>
        </div>
      </div>
    </footer>
  );
}

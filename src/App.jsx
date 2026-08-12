import React from "react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A modern shopping platform with product filtering, cart management, authentication, and responsive UI.",
    tags: ["React", "Tailwind", "Node.js"],
    color: "from-violet-500 to-indigo-500",
  },
  {
    title: "Analytics Dashboard",
    description:
      "A responsive analytics dashboard featuring charts, KPIs, tables, and a clean data-focused interface.",
    tags: ["React", "Charts", "Tailwind"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Task Management App",
    description:
      "A productivity application for managing projects, tasks, priorities, and team workflows.",
    tags: ["React", "Firebase", "Tailwind"],
    color: "from-pink-500 to-rose-500",
  },
];

const skills = [
  "React.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Next.js",
  "Node.js",
  "Git & GitHub",
  "REST APIs",
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-xl font-bold tracking-tight">
            Alex<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-violet-100"
          >
            Let's Talk
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden"
        >
          <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[100px]" />

          <div className="relative mx-auto grid max-w-6xl gap-16 px-6 pb-20 pt-32 md:grid-cols-[1.3fr_0.7fr] md:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Available for freelance work
              </div>

              <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                I build digital
                <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  experiences.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
                I'm Alex, a frontend developer focused on creating fast,
                accessible, and beautiful web applications with React and
                modern technologies.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-violet-600 px-7 py-3.5 font-semibold transition hover:bg-violet-500"
                >
                  View My Work →
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-white/15 px-7 py-3.5 font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/5"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-12 flex gap-8 text-sm text-slate-500">
                <span>Based in Pakistan</span>
                <span>•</span>
                <span>3+ Years Experience</span>
              </div>
            </div>

            {/* Hero card */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-violet-600 to-cyan-500 opacity-20 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-slate-500">portfolio.jsx</span>
                </div>

                <div className="space-y-3 font-mono text-sm">
                  <p>
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-cyan-300">developer</span> = {"{"}
                  </p>

                  <p className="pl-5">
                    name: <span className="text-green-300">"Alex"</span>,
                  </p>

                  <p className="pl-5">
                    role:{" "}
                    <span className="text-green-300">
                      "Frontend Developer"
                    </span>
                    ,
                  </p>

                  <p className="pl-5">
                    stack: [
                    <span className="text-green-300">"React"</span>,{" "}
                    <span className="text-green-300">"Tailwind"</span>],
                  </p>

                  <p className="pl-5">
                    passion: <span className="text-orange-300">∞</span>,
                  </p>

                  <p>{"}"}</p>
                </div>

                <div className="mt-10 rounded-2xl bg-white/5 p-4">
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-slate-400">Building</span>
                    <span className="text-green-400">●</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-white/5 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
                  About Me
                </p>

                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Turning ideas into
                  <span className="text-slate-500"> real products.</span>
                </h2>
              </div>

              <div className="space-y-5 text-slate-400 leading-7">
                <p>
                  I’m a frontend developer who enjoys solving complex problems
                  with simple, intuitive interfaces.
                </p>

                <p>
                  My focus is on building responsive applications that look
                  great, perform well, and provide an excellent user
                  experience.
                </p>

                <p>
                  When I'm not coding, I enjoy exploring new technologies,
                  improving my design skills, and working on side projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="bg-slate-900/40 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Skills
            </p>

            <h2 className="text-4xl font-bold tracking-tight">
              Technologies I work with
            </h2>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center text-sm font-medium text-slate-300 transition hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/5"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
                  Selected Work
                </p>

                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Featured Projects
                </h2>
              </div>

              <a
                href="#contact"
                className="text-sm font-semibold text-slate-400 transition hover:text-white"
              >
                Have a project in mind? →
              </a>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-white/20"
                >
                  <div
                    className={`h-48 bg-gradient-to-br ${project.color} p-6`}
                  >
                    <div className="flex h-full items-end">
                      <div className="w-full rounded-xl border border-white/20 bg-black/20 p-4 backdrop-blur-md">
                        <div className="mb-3 flex gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-white/70" />
                          <span className="h-2 w-2 rounded-full bg-white/50" />
                          <span className="h-2 w-2 rounded-full bg-white/30" />
                        </div>
                        <div className="h-2 w-3/4 rounded bg-white/30" />
                        <div className="mt-2 h-2 w-1/2 rounded bg-white/20" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold">{project.title}</h3>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="mt-6 text-sm font-semibold text-white transition group-hover:text-violet-400">
                      View Project ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="border-y border-white/5 bg-slate-900/30 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Experience
            </p>

            <h2 className="text-4xl font-bold">My journey</h2>

            <div className="mt-12 space-y-8">
              {[
                {
                  year: "2024 — Present",
                  role: "Senior Frontend Developer",
                  company: "Creative Studio",
                },
                {
                  year: "2022 — 2024",
                  role: "Frontend Developer",
                  company: "Digital Agency",
                },
                {
                  year: "2021 — 2022",
                  role: "Junior Web Developer",
                  company: "Tech Startup",
                },
              ].map((item) => (
                <div
                  key={item.year}
                  className="grid gap-3 border-l border-violet-400/30 pl-6 md:grid-cols-[180px_1fr]"
                >
                  <span className="text-sm text-violet-400">{item.year}</span>

                  <div>
                    <h3 className="text-lg font-semibold">{item.role}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-28">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Get In Touch
            </p>

            <h2 className="text-5xl font-black tracking-tight sm:text-6xl">
              Let's build something
              <span className="block text-slate-500">great together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-slate-400">
              Have an idea, a project, or just want to say hello? I'd love to
              hear from you.
            </p>

            <a
              href="mailto:hello@example.com"
              className="mt-9 inline-flex rounded-full bg-white px-8 py-4 font-semibold text-slate-950 transition hover:bg-violet-100"
            >
              hello@example.com
            </a>

            <div className="mt-10 flex justify-center gap-6 text-sm text-slate-500">
              <a href="#" className="transition hover:text-white">
                GitHub
              </a>
              <a href="#" className="transition hover:text-white">
                LinkedIn
              </a>
              <a href="#" className="transition hover:text-white">
                Twitter
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 text-sm text-slate-600 sm:flex-row">
          <p>© 2026 Alex. All rights reserved.</p>
          <p>Designed & built with React + Tailwind.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
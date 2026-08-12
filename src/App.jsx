import React from "react";

const experiences = [
  {
    company: "Company Name",
    role: "Senior Software Engineer",
    period: "2023 — Present",
    description:
      "Leading the development of scalable web applications, collaborating across product and engineering teams, and improving application performance and user experience.",
  },
  {
    company: "Previous Company",
    role: "Software Engineer",
    period: "2021 — 2023",
    description:
      "Built and maintained production-grade applications, developed reusable components, and worked closely with designers and product managers.",
  },
  {
    company: "Earlier Company",
    role: "Junior Developer",
    period: "2019 — 2021",
    description:
      "Worked on frontend and backend features while building a strong foundation in software engineering and modern web technologies.",
  },
];

const projects = [
  {
    title: "Project One",
    description:
      "A modern web application designed to solve a real-world problem with a clean and intuitive user experience.",
    tags: ["React", "Node.js", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Project Two",
    description:
      "A scalable platform featuring authentication, dashboards, data visualization, and a responsive interface.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    title: "Project Three",
    description:
      "An automation-focused product that simplifies complex workflows and saves users valuable time.",
    tags: ["Python", "API", "AWS"],
    link: "#",
  },
];

const skills = [
  "React",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Python",
  "Tailwind CSS",
  "REST APIs",
  "PostgreSQL",
  "Git",
  "AWS",
  "Docker",
];

function ArrowUpRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.34-1.77-1.34-1.77-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.23 1.84 1.23 1.07 1.84 2.8 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6-.01c2.3-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.62 0 4.29 2.38 4.29 5.47v6.28ZM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.54 20.45H7.1V8.99H3.54v11.46ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <header className="fixed left-0 right-0 top-0 z-50">
        <nav className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-zinc-200/80 bg-white/80 px-5 py-3 shadow-sm backdrop-blur-xl">
          <a href="#" className="text-sm font-bold tracking-tight">
            YOURNAME<span className="text-zinc-400">.</span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-zinc-500 md:flex">
            <a href="#about" className="transition hover:text-zinc-900">
              About
            </a>
            <a href="#experience" className="transition hover:text-zinc-900">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-zinc-900">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-zinc-900">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-700"
          >
            Let's talk
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
          {/* Decorative background */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-zinc-200/40 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-4xl">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span className="text-sm text-zinc-500">
                  Available for selected opportunities
                </span>
              </div>

              <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
                I build digital
                <br />
                <span className="text-zinc-400">experiences that matter.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-7 text-zinc-500 sm:text-lg">
                I'm <span className="font-medium text-zinc-900">Your Name</span>
                , a software engineer focused on building thoughtful,
                performant, and scalable products for the web.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                  View my work
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight />
                  </span>
                </a>

                <a
                  href="/resume.pdf"
                  className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium transition hover:border-zinc-900"
                >
                  Download résumé
                </a>
              </div>
            </div>

            <div className="mt-24 flex items-center gap-6 text-sm text-zinc-400">
              <span>Scroll to explore</span>
              <div className="h-px w-16 bg-zinc-300" />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-zinc-200 px-6 py-28">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                01 — About
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                A little about me.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-8 text-zinc-500">
              <p>
                I’m a developer who enjoys turning complex problems into simple,
                elegant products. I care deeply about the details — from
                architecture and performance to the small interactions that make
                an interface feel great.
              </p>

              <p>
                Over the years, I’ve worked across the product lifecycle, from
                understanding user needs and designing solutions to shipping,
                measuring, and continuously improving them.
              </p>

              <p>
                When I’m not coding, you’ll usually find me learning something
                new, exploring ideas, or working on side projects.
              </p>

              <div className="grid grid-cols-2 gap-8 border-t border-zinc-200 pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-3xl font-semibold text-zinc-900">5+</p>
                  <p className="mt-1 text-sm text-zinc-400">Years experience</p>
                </div>

                <div>
                  <p className="text-3xl font-semibold text-zinc-900">20+</p>
                  <p className="mt-1 text-sm text-zinc-400">Projects shipped</p>
                </div>

                <div>
                  <p className="text-3xl font-semibold text-zinc-900">10+</p>
                  <p className="mt-1 text-sm text-zinc-400">Technologies</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="border-t border-zinc-200 bg-white px-6 py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                02 — Experience
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Where I’ve worked.
              </h2>
            </div>

            <div className="divide-y divide-zinc-200">
              {experiences.map((experience, index) => (
                <div
                  key={index}
                  className="grid gap-5 py-10 md:grid-cols-[180px_1fr_140px]"
                >
                  <p className="text-sm font-medium text-zinc-400">
                    {experience.period}
                  </p>

                  <div>
                    <h3 className="text-lg font-semibold">
                      {experience.role}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500">
                      {experience.company}
                    </p>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-500">
                      {experience.description}
                    </p>
                  </div>

                  <div className="hidden justify-end md:flex">
                    <span className="h-fit rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-400">
                      Full-time
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-zinc-200 px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  03 — Selected Work
                </p>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Things I’ve built.
                </h2>
              </div>

              <a
                href="#"
                className="flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900"
              >
                View GitHub
                <ArrowUpRight />
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <a
                  href={project.link}
                  key={project.title}
                  className={`group rounded-3xl border border-zinc-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/40 ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`mb-12 rounded-2xl bg-zinc-100 ${
                      index === 0 ? "h-72" : "h-56"
                    }`}
                  >
                    <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                      Project preview
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {project.title}
                      </h3>

                      <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs text-zinc-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 transition group-hover:bg-zinc-900 group-hover:text-white">
                      <ArrowUpRight />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="border-y border-zinc-200 bg-zinc-950 px-6 py-24 text-white">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  04 — Skills
                </p>
                <h2 className="text-3xl font-semibold tracking-tight">
                  Tools I work with.
                </h2>
              </div>

              <div className="flex flex-wrap content-start gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-zinc-800 px-5 py-2.5 text-sm text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-6 py-32">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                05 — Contact
              </p>

              <h2 className="text-5xl font-semibold leading-tight tracking-[-0.04em] sm:text-7xl">
                Have a project
                <br />
                <span className="text-zinc-400">in mind?</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-7 text-zinc-500">
                I’m always open to discussing interesting products, ambitious
                ideas, and opportunities to build something meaningful.
              </p>

              <a
                href="mailto:hello@example.com"
                className="group mt-9 inline-flex items-center gap-3 border-b border-zinc-900 pb-2 text-lg font-medium"
              >
                hello@example.com
                <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  <ArrowUpRight />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>

          <div className="flex items-center gap-5 text-zinc-400">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-900"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-zinc-900"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
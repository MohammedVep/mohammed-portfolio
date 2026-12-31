import Link from "next/link";
import { profileData } from "@/content/profile";
import { projectsData } from "@/content/projects";

const demos = [
  { id: "netpulse", label: "NetPulse", detail: "Multi-region uptime monitoring" },
  { id: "cloud-code-execution", label: "Cloud Sandbox", detail: "Isolated code execution" },
  { id: "autoscale-os", label: "AutoScale OS", detail: "Java autoscaling control loop" },
  { id: "sentinel-mesh", label: "SentinelMesh", detail: "Service security dashboard" },
] as const;

const facts = [
  { label: "Education", value: "Honours BCS, 2026", detail: "Algoma University, 3.7/4.0 GPA" },
  { label: "Core stack", value: "Java, TypeScript, Python, Go", detail: "AWS, Docker, Terraform, SQL" },
  { label: "Location", value: profileData.location, detail: "On-site, hybrid, or remote (EST/EDT)" },
  { label: "Work status", value: "Authorized in Canada", detail: "No sponsorship required" },
];

const secondaryButton =
  "rounded-md border border-neutral-700 px-5 py-3 text-sm font-semibold text-neutral-200 transition hover:border-emerald-500/60 hover:text-emerald-200";

export default function Hero() {
  return (
    <section className="bg-black py-14 md:py-20">
      <div className="container mx-auto px-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 px-3 py-1 text-sm text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          Open to new grad software engineering roles
        </p>
        <h1 className="mt-5 text-5xl font-bold tracking-tighter text-white md:text-6xl">
          {profileData.name}
        </h1>
        <p className="mt-3 text-xl font-semibold text-emerald-300">{profileData.title}</p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">{profileData.summary}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-emerald-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-emerald-300"
          >
            View Resume
          </a>
          <a href={`mailto:${profileData.email}`} className={secondaryButton}>
            Email Me
          </a>
          <a href={profileData.githubUrl} target="_blank" rel="noreferrer" className={secondaryButton}>
            GitHub
          </a>
          <a href={profileData.linkedInUrl} target="_blank" rel="noreferrer" className={secondaryButton}>
            LinkedIn
          </a>
        </div>

        <dl className="mt-10 grid gap-x-6 gap-y-5 border-y border-neutral-800 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-neutral-500">{fact.label}</dt>
              <dd className="mt-1 font-semibold text-white">{fact.value}</dd>
              <dd className="text-sm text-neutral-400">{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold text-white">Try the live projects</h2>
          <Link href="/#featured-systems" className="text-sm text-emerald-300 hover:text-emerald-200">
            How they work
          </Link>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {demos.map((demo) => (
            <a
              key={demo.id}
              href={projectsData.find((project) => project.id === demo.id)?.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-neutral-800 bg-neutral-950 p-4 transition hover:border-emerald-500/60"
            >
              <p className="font-semibold text-white">{demo.label}</p>
              <p className="mt-1 text-sm text-neutral-400">{demo.detail}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

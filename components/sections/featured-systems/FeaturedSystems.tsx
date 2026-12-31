import { projectsData } from "@/content/projects";

type FeaturedCopy = {
  id: string;
  name: string;
  summary: string;
  points: string[];
  demoNote?: string;
};

const featured: FeaturedCopy[] = [
  {
    id: "netpulse",
    name: "NetPulse",
    summary:
      "An uptime monitoring app for teams. It checks endpoints from four AWS regions, opens an incident when a service fails, and alerts without flooding people with false alarms.",
    points: [
      "Schedules checks through EventBridge and SQS, runs them on AWS Lambda, and stores results in DynamoDB.",
      "Opens an incident only after two consecutive failures, so one bad sample does not trigger an alert.",
      "In a March 2026 failure drill, I stopped 2 of 4 workers mid-run: all 10,000 events were still processed, including 3,684 replayed from the dead-letter queue.",
      "In a separate PostgreSQL and PgBouncer load drill, 10,000 of 10,000 writes completed at about 5,500 writes per second.",
    ],
  },
  {
    id: "cloud-code-execution",
    name: "Cloud Sandbox",
    summary:
      "Runs code submitted by users in isolated containers, with a queue between the API and the workers.",
    points: [
      "Workers scale down to zero when idle and start again when jobs are queued.",
      "Per-tenant quotas, bounded CPU and memory, retries, and a dead-letter queue.",
      "Infrastructure defined in Terraform on AWS ECS/Fargate.",
    ],
    demoNote: "The backend sleeps when idle, so the first run takes longer.",
  },
  {
    id: "autoscale-os",
    name: "AutoScale OS",
    summary:
      "A Java control loop that turns CPU, memory, and backlog into scaling decisions you can inspect.",
    points: [
      "Shows current and desired replicas, and the reason for each decision.",
      "Cooldown and minimum-replica rules prevent rapid scaling up and down.",
      "Built with Java, Kubernetes, Redis, AWS, and Terraform.",
    ],
    demoNote: "The API sleeps when idle and wakes when you open the demo.",
  },
  {
    id: "sentinel-mesh",
    name: "SentinelMesh",
    summary:
      "A security dashboard showing which services may talk to each other and which requests were blocked.",
    points: [
      "Separates policy denials, rate limits, and authentication failures.",
      "Audit trail with the caller, target service, path, and trace ID.",
      "Service trust map and policy version history.",
    ],
    demoNote: "Counters read zero while it sleeps. Press \"Wake services\" to start it.",
  },
];

const linkClass = "rounded-md border px-3 py-2 text-sm font-semibold transition";

export default function FeaturedSystems() {
  return (
    <section id="featured-systems" className="border-t border-neutral-900 bg-black py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
        <p className="mt-2 max-w-2xl text-neutral-400">
          Independent projects I designed, built, and deployed. Load and failure results come from
          test drills, not customer traffic.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {featured.map((item, index) => {
            const project = projectsData.find((candidate) => candidate.id === item.id);
            if (!project) return null;
            const isFlagship = index === 0;

            return (
              <article
                key={item.id}
                className={`flex flex-col rounded-xl border bg-neutral-950 p-6 ${
                  isFlagship ? "border-emerald-500/40 lg:col-span-3" : "border-neutral-800"
                }`}
              >
                <h3 className={`font-bold text-white ${isFlagship ? "text-2xl" : "text-xl"}`}>
                  {item.name}
                </h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-neutral-300">{item.summary}</p>
                <ul
                  className={`mt-4 list-disc gap-x-10 gap-y-2 pl-5 text-sm leading-relaxed text-neutral-300 ${
                    isFlagship ? "grid md:grid-cols-2" : "space-y-2"
                  }`}
                >
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-neutral-500">{project.tags.join(" · ")}</p>

                <div className="mt-auto pt-5">
                  {item.demoNote ? (
                    <p className="mb-3 text-sm text-amber-200/80">{item.demoNote}</p>
                  ) : null}
                  <div className="flex flex-wrap gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`${linkClass} border-emerald-500/50 text-emerald-300 hover:border-emerald-300`}
                      >
                        Live Demo
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`${linkClass} border-neutral-700 text-neutral-200 hover:border-neutral-500`}
                      >
                        Code
                      </a>
                    ) : null}
                    {project.systemDesignUrl ? (
                      <a
                        href={project.systemDesignUrl}
                        className={`${linkClass} border-neutral-700 text-neutral-200 hover:border-neutral-500`}
                      >
                        System Design
                      </a>
                    ) : null}
                    {isFlagship ? (
                      <a
                        href={`${project.liveUrl}/proof-pack`}
                        target="_blank"
                        rel="noreferrer"
                        className={`${linkClass} border-neutral-700 text-neutral-200 hover:border-neutral-500`}
                      >
                        Drill Results
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

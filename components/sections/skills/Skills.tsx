const skillGroups = [
  { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "Go", "SQL"] },
  { group: "Backend & Data", items: ["Node.js", "REST APIs", "WebSockets", "PostgreSQL", "MySQL", "DynamoDB", "Redis", "Supabase"] },
  { group: "Cloud & Infrastructure", items: ["AWS (Lambda, ECS/Fargate, SQS)", "Docker", "Kubernetes", "Terraform", "AWS CDK"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Angular"] },
  { group: "Reliability", items: ["Prometheus", "Grafana", "Go pprof", "Dead-letter queues", "mTLS"] },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-neutral-900 bg-black py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white">Technical Skills</h2>
        <dl className="mt-6 divide-y divide-neutral-800 border-y border-neutral-800">
          {skillGroups.map(({ group, items }) => (
            <div key={group} className="grid gap-2 py-4 md:grid-cols-[14rem_1fr]">
              <dt className="font-semibold text-white">{group}</dt>
              <dd className="text-neutral-300">{items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

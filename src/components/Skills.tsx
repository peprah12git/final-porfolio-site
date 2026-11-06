import Reveal from "./Reveal";

const tools = [
  { name: "Java", use: "Typed, object-oriented backend code", where: "Backend" },
  { name: "Spring Boot", use: "REST APIs and services, with Spring Security, Spring AOP and Hibernate/JPA", where: "Backend" },
  { name: "PostgreSQL / PostGIS", use: "Relational data and spatial queries for pricing zones and nearby riders", where: "Data" },
  { name: "MySQL, SQLite, Redis", use: "Other stores, and Redis for caching", where: "Data" },
  { name: "JUnit 5, Mockito, JMeter", use: "Unit tests, mocks and load testing", where: "Testing" },
  { name: "Python", use: "Scripting, automation and computer vision", where: "Backend" },
  { name: "JavaScript", use: "Web frontends and the browser side of the APIs I build", where: "Web" },
  { name: "Dart, Flutter", use: "Cross-platform mobile apps from one codebase", where: "Mobile" },
  { name: "Docker", use: "Multi-stage builds and Compose for local Postgres, Redis and app", where: "DevOps" },
  { name: "AWS", use: "ECS Fargate, ECR, RDS, CloudFormation, IAM and Secrets Manager", where: "Cloud" },
  { name: "GitHub Actions, CodeDeploy", use: "CI/CD with OIDC and blue/green releases", where: "DevOps" },
  { name: "Terraform", use: "Cloud infrastructure defined as code", where: "DevOps" },
  { name: "Kubernetes", use: "Deploying and scaling containerised services", where: "DevOps" },
];

const Skills = () => {
  return (
    <section id="skills" className="border-t border-line py-24">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_2fr]">
        <Reveal>
          <h2 className="section-title">Toolkit</h2>
          <p className="mt-4 leading-relaxed text-muted">
            The languages, frameworks and infrastructure tools I work with.
          </p>
        </Reveal>

        <Reveal>
          <table className="w-full text-left">
            <thead className="label">
              <tr className="border-b border-line">
                <th className="pb-3 font-normal">Tool</th>
                <th className="hidden pb-3 font-normal sm:table-cell">Used for</th>
                <th className="pb-3 text-right font-normal">Area</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool) => (
                <tr key={tool.name} className="group border-b border-line transition hover:bg-ink/[0.03]">
                  <td className="py-3.5 pr-4 align-top font-medium">
                    {tool.name}
                    <span className="mt-1 block text-sm font-normal text-muted sm:hidden">{tool.use}</span>
                  </td>
                  <td className="hidden py-3.5 pr-4 align-top text-muted sm:table-cell">{tool.use}</td>
                  <td className="py-3.5 text-right align-top font-mono text-xs leading-6 text-muted group-hover:text-accent">
                    {tool.where}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;

import { useEffect } from "react";
import { setPageMeta } from "../../utils/seo";
import "./projects.css";

type Project = {
  name: string;
  summary: string;
  problem?: string;
  solution?: string;
  impact?: string;
  stack: string[];
  role: string;
  link?: { label: string; href: string };
};

const projects: Project[] = [
  {
    name: "My Portfolio Site",
    summary: "An up-to-date portfolio website showcasing my experience and work.",
    problem:
      "I needed a single source of truth for my work, technical strengths, and contact flow.",
    solution:
      "Designed and built a fast React + TypeScript portfolio with focused routes for projects, resume, and outreach.",
    impact:
      "Created a cleaner personal brand presence with a direct path for opportunities.",
    stack: ["Vite (React)", "TypeScript", "Serverless", "AWS"],
    role: "Designed, engineered, and launched end-to-end.",
    link: {
      label: "View source code",
      href: "https://github.com/grrowe/grahamrowe.dev-ts",
    },
  },
  {
    name: "Aptible Dashboard (Modernized)",
    summary:
      "An updated customer dashboard rebuilt with a more modern frontend stack.",
    problem:
      "Legacy implementation made feature work slower and harder to maintain.",
    solution:
      "Helped migrate features to a Vite + React architecture and implemented customer-support tooling.",
    impact:
      "Improved development velocity and made ongoing feature delivery more maintainable.",
    stack: ["Vite (React)", "Ruby on Rails", "PostgreSQL", "Docker", "AWS"],
    role: "Migrated features, built new functionality, and collaborated across product/support needs.",
  },
  {
    name: "Aptible Legacy Customer Dashboard",
    summary: "Maintained and extended a legacy Ember.js customer dashboard.",
    problem:
      "The codebase was older Ember, and original context had been lost over time.",
    solution:
      "Quickly ramped on legacy Ember patterns to maintain momentum and deliver required updates.",
    impact:
      "Kept critical product workflows stable while new platform improvements progressed.",
    stack: ["Ember.js", "Ruby on Rails", "PostgreSQL", "Docker", "AWS"],
    role: "Owned maintenance and feature changes in a high-context legacy environment.",
  },
  {
    name: "IVM Customer + Internal Dashboard",
    summary: "A dashboard platform for vending machine operations and customer workflows.",
    problem:
      "Teams needed better operational visibility and tooling around machine workflows.",
    solution:
      "Built frontend experiences and partnered with support/backend teams to ship features quickly.",
    impact:
      "Delivered more usable workflows for customers and internal teams in one platform.",
    stack: ["Vue.js", "Vuex", "ASP.NET Core", "MySQL", "Azure"],
    role: "Solo frontend developer responsible for UI delivery and feature implementation.",
  },
  {
    name: "Irving Materials Internal Applications",
    summary: "Internal applications platform used across multiple business departments.",
    problem:
      "Department-specific processes relied on slower, more manual workflows.",
    solution:
      "Built role-specific internal apps for parts tracking and customer pricing operations.",
    impact:
      "Improved process efficiency and reduced manual overhead for business-critical teams.",
    stack: ["React", "Redux", "Node.js", "Express", "MySQL", "AWS"],
    role: "Part of a small team designing and implementing internal business software.",
  },
];

const Projects = () => {
  useEffect(() => {
    setPageMeta(
      "Projects | Graham Rowe",
      "A selection of Graham Rowe's full-stack software projects, including product modernization, internal platforms, and business workflow tools."
    );
  }, []);

  return (
    <section className="projectsPage">
      <header className="projectsHeader">
        <p className="eyebrow">Selected work</p>
        <h2>Projects that solve real product and business problems</h2>
        <p>
          I build full-stack software with an emphasis on maintainability,
          performance, and practical outcomes.
        </p>
      </header>

      <div className="projectGrid">
        {projects.map((project) => (
          <article className="projectCard" key={project.name}>
            <h3>{project.name}</h3>
            <p className="summary">{project.summary}</p>

            <div className="projectSection">
              <h4>Problem</h4>
              <p>{project.problem}</p>
            </div>

            <div className="projectSection">
              <h4>Solution</h4>
              <p>{project.solution}</p>
            </div>

            <div className="projectSection">
              <h4>Impact</h4>
              <p>{project.impact}</p>
            </div>

            <div className="projectSection">
              <h4>Tech Stack</h4>
              <ul>
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="projectSection">
              <h4>My Role</h4>
              <p>{project.role}</p>
            </div>

            {project.link ? (
              <a href={project.link.href} target="_blank" rel="noreferrer">
                {project.link.label}
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;

import { useEffect } from "react";
import "./resume.css";

import DownloadResume from "../components/downloadResume.tsx";
import { setPageMeta } from "../../utils/seo";

type Role = {
  title: string;
  period: string;
  bullets: string[];
};

type Experience = {
  company: string;
  location: string;
  roles: Role[];
};

const experience: Experience[] = [
  {
    company: "Remodel Health",
    location: "Indianapolis, IN (Hybrid)",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "January 2026 – Present",
        bullets: [
          "Integrating third-party HR platforms for benefits, payroll, and employee data workflows.",
          "Building and maintaining backend services for secure, reliable data exchange.",
          "Implementing full-stack features from schema design to frontend delivery in modern JavaScript/TypeScript stacks.",
          "Partnering with product, design, and engineering teams to ship production-ready integrations.",
        ],
      },
      {
        title: "Full Stack Engineer",
        period: "June 2025 – January 2026",
        bullets: [
          "Contributed to core SaaS features and HR platform integrations in production environments.",
          "Implemented RESTful APIs and data models for internal workflows and external platform connectivity.",
          "Tested, debugged, and maintained integrations across multiple environments.",
        ],
      },
    ],
  },
  {
    company: "Aptible",
    location: "Remote",
    roles: [
      {
        title: "Customer Reliability Engineer",
        period: "August 2022 – November 2024",
        bullets: [
          "Resolved 120+ customer incidents weekly and helped sustain a 98% user satisfaction rate.",
          "Built internal automation tooling with React, Rails, and Postgres to improve team efficiency.",
          "Collaborated across teams to develop, test, and deploy scalable software improvements.",
          "Translated customer pain points into actionable product and engineering feedback.",
        ],
      },
    ],
  },
  {
    company: "IVM, Inc.",
    location: "Indianapolis, IN",
    roles: [
      {
        title: "Front End Software Engineer",
        period: "March 2022 – August 2022",
        bullets: [
          "Built a Vue.js frontend that reduced load time by 40% and increased engagement by 35%.",
          "Helped scale frontend applications from 5,000 to 10,000 daily active users.",
          "Created internal productivity tools that reduced manual workload by 40%.",
          "Developed reusable, maintainable component architecture using Vue best practices.",
        ],
      },
    ],
  },
  {
    company: "Irving Materials Inc.",
    location: "Greenfield, IN",
    roles: [
      {
        title: "Full Stack Software Engineer",
        period: "March 2020 – March 2022",
        bullets: [
          "Built internal tools using SQL, Express, React, and Node to improve employee efficiency.",
          "Delivered secure and scalable software aligned with modern coding and architecture standards.",
          "Integrated REST and GraphQL third-party APIs to expand functionality and improve UX.",
          "Collaborated with cross-functional stakeholders to ship high-quality products on schedule.",
        ],
      },
    ],
  },
];

const skills = [
  "Incident management and log analysis",
  "API design and integrations",
  "React and Vue",
  "Node.js",
  "Ruby on Rails",
  "TypeScript",
  "Software development lifecycle",
  "SQL and PostgreSQL",
  "Debugging and production support",
  "RESTful API design",
];

const Resume = () => {
  useEffect(() => {
    setPageMeta(
      "Resume | Graham Rowe",
      "Experience, technical skills, and career history for Graham Rowe, Senior Software Engineer."
    );
  }, []);

  return (
    <section id="resumeContent">
      <div id="leftWrapper">
        <header className="title">
          <p className="eyebrow">Resume</p>
          <h1>Graham Rowe</h1>
          <h2>Senior Software Engineer</h2>
        </header>

        <section className="workExp">
          <h3>Work Experience</h3>

          {experience.map((job) => (
            <article className="experienceCard" key={`${job.company}-${job.location}`}>
              <h4>
                {job.company} <span>· {job.location}</span>
              </h4>

              {job.roles.map((role) => (
                <div className="roleBlock" key={`${job.company}-${role.title}`}>
                  <div className="roleHeader">
                    <h5>{role.title}</h5>
                    <p>{role.period}</p>
                  </div>
                  <ul>
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </section>

        <section className="education">
          <h3>Education</h3>
          <article className="experienceCard">
            <h4>Indiana University Purdue University Indianapolis (IUPUI)</h4>
            <p className="period">August 2018 – May 2021</p>
          </article>
        </section>
      </div>

      <aside id="rightWrapper">
        <section className="contactInfo asideCard">
          <h3>Contact</h3>
          <div className="skillWrapper">
            <h4>Email</h4>
            <a href="mailto:grahamrowedev@gmail.com">grahamrowedev@gmail.com</a>
          </div>
          <div className="skillWrapper">
            <h4>LinkedIn</h4>
            <a href="https://www.linkedin.com/in/gmrowewebdev/" target="_blank" rel="noreferrer">
              linkedin.com/in/gmrowewebdev
            </a>
          </div>
          <div className="skillWrapper">
            <h4>GitHub</h4>
            <a href="https://github.com/grrowe" target="_blank" rel="noreferrer">
              github.com/grrowe
            </a>
          </div>
        </section>

        <section className="skills asideCard">
          <h3>Skills</h3>
          <ul className="skillsList">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <DownloadResume />
        </section>
      </aside>
    </section>
  );
};

export default Resume;

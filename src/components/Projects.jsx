import React from "react";
import "../styles/Projects.css";
import FolderOpenRoundedIcon from "@mui/icons-material/FolderOpenRounded";
import FadeInSection from "./FadeInSection";
import { Carousel } from "react-bootstrap";
import ExternalLinks from "./ExternalLinks";

const spotlightProjects = {
  "Multi-Tenant POS & Inventory SaaS": {
    title: "Multi-Tenant POS & Inventory SaaS",
    desc: "A multi-branch retail point-of-sale and inventory platform with database-level tenant isolation, idempotent checkout processing, end-of-day Z-Report auditing, and automated daily SMS business insights powered by Celery, Redis, and Arkesel.",
    techStack: "Django · PostgreSQL · Redis · Celery · AWS · Nginx",
    link: "https://github.com/ahrisam/POS.git",
    open: "https://pos.scaleupsite.online/",
    image: "/assets/pos-system.png",
  },
  "Behind the Hook": {
    title: "Behind the Hook",
    desc: "An interactive music discovery experience that helps fans connect with the story behind a song through timed listening notes, lyrics, credits, and artist content.",
    techStack: "Django · Python · JavaScript · HTML · CSS",
    link: "https://github.com/ahrisam/hack.git",
    image: "/assets/behind-the-hook.png",
  },
};

const projects = {
  "Multi-Tenant POS & Inventory SaaS": {
    desc: "A multi-branch retail point-of-sale and inventory platform with database-level tenant isolation, idempotent checkout processing, end-of-day Z-Report auditing, and automated daily SMS business insights powered by Celery, Redis, and Arkesel.",
    techStack: "Django · PostgreSQL · Redis · Celery · AWS · Nginx",
    link: "https://github.com/ahrisam/POS.git",
    open: "https://pos.scaleupsite.online/",
  },
  "Behind the Hook": {
    desc: "An interactive music discovery experience that helps fans connect with the story behind a song through timed listening notes, lyrics, credits, and artist content.",
    techStack: "Django · Python · JavaScript · HTML · CSS",
    link: "https://github.com/ahrisam/hack.git",
    image: "/assets/behind-the-hook.png",
  },
};

const Projects = () => {
  return (
    <div id="projects">
      <div className="section-header ">
        <span className="section-title">/ software</span>
        <a
          href="https://github.com/ahrisam"
          className="explore-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          View all projects
        </a>
      </div>
      <div className="spotlight-projects-desktop">
        <Carousel interval={5000}>
          {Object.keys(spotlightProjects).map((key, i) => (
            <Carousel.Item key={i}>
              <img
                className="d-block w-100"
                src={spotlightProjects[key]["image"]}
                alt={key}
              />
              <Carousel.Caption>
                <h3>{spotlightProjects[key]["title"]}</h3>
                <div>
                  {spotlightProjects[key]["desc"]}
                  <div className="techStack">
                    {spotlightProjects[key]["techStack"]}
                  </div>
                </div>
                <ExternalLinks
                  githubLink={spotlightProjects[key]["link"]}
                  openLink={spotlightProjects[key]["open"]}
                />
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      <div className="spotlight-projects-mobile">
        {Object.keys(spotlightProjects).map((key, i) => (
          <FadeInSection key={i} delay={(i + 1) * 100 + "ms"}>
            <div className="projects-card">
              <div className="card-header">
                <div className="folder-icon">
                  <FolderOpenRoundedIcon sx={{ fontSize: 35 }} />
                </div>
                <ExternalLinks
                  githubLink={spotlightProjects[key]["link"]}
                  openLink={spotlightProjects[key]["open"]}
                />
              </div>

              <a
                href={
                  spotlightProjects[key]["open"] ||
                  spotlightProjects[key]["link"]
                }
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-link"
              >
                <div className="card-title">
                  {spotlightProjects[key]["title"]}
                </div>
                <div className="spotlight-mobile-image">
                  <img src={spotlightProjects[key]["image"]} alt={key} />
                </div>
              </a>
              <div className="card-desc">{spotlightProjects[key]["desc"]}</div>
              <div className="card-tech">{spotlightProjects[key]["techStack"]}</div>
            </div>
          </FadeInSection>
        ))}
      </div>
      <div className="project-container">
        <ul className="projects-grid">
          {Object.keys(projects).map((key, i) => (
            <FadeInSection key={i} delay={(i + 1) * 100 + "ms"}>
              <li className="projects-card">
                <div className="card-header">
                  <div className="folder-icon">
                    <FolderOpenRoundedIcon sx={{ fontSize: 35 }} />
                  </div>
                  <ExternalLinks
                    githubLink={projects[key]["link"]}
                    openLink={projects[key]["open"]}
                  />
                </div>

                <div className="card-title">{key}</div>
                {projects[key]["image"] && (
                  <img
                    className="project-preview"
                    src={projects[key]["image"]}
                    alt={`${key} preview`}
                  />
                )}
                <div className="card-desc">{projects[key]["desc"]}</div>
                <div className="card-tech">{projects[key]["techStack"]}</div>
              </li>
            </FadeInSection>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Projects;

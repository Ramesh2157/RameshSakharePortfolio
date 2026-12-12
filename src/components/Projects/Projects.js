import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import {
  FiActivity,
  FiBarChart2,
  FiBox,
  FiBriefcase,
  FiCoffee,
  FiMonitor,
  FiSettings,
  FiZap,
} from "react-icons/fi";

const professionalProjects = [
  {
    title: "Energy Monitoring and Efficiency Analytics",
    Icon: FiZap,
    description:
      "Build Greenovative's energy monitoring platform with Angular, .NET, and PostgreSQL. Develop plant- and sensor-level dashboards with amCharts 5, configurable efficiency analytics, and interval- and schedule-based reporting.",
  },
  {
    title: "Digital Production System (TDK)",
    Icon: FiActivity,
    description:
      "Built a manufacturing platform with Java, Angular, Node.js, and PostgreSQL. Designed a Kafka pipeline for real-time machine tag changes and delivered QR-based material tracking and dashboards for OEE, production, quality, and maintenance.",
  },
  {
    title: "Machine Monitoring",
    Icon: FiMonitor,
    description:
      "Built a Node.js connector to sync work orders from Oracle and used Angular and PostgreSQL to support production planning, real-time machine monitoring, and performance analytics.",
  },
  {
    title: "Traceability System (Tata Toyo)",
    Icon: FiBox,
    description:
      "Implemented carrier and material tracking across the production line, integrated automated label printing, and connected third-party systems to support trace reports and real-time shop-floor visibility.",
  },
  {
    title: "Kolabtree",
    Icon: FiBriefcase,
    description:
      "Migrated a freelance marketplace from jQuery to Angular and built a job management tool for freelance experts.",
  },
  {
    title: "Boop Admin Tool",
    Icon: FiSettings,
    description:
      "Built an admin platform with Angular, NestJS, and PostgreSQL to manage user data, app activity, and settings.",
  },
];

const personalProjects = [
  {
    title: "Tradeinwaves",
    Icon: FiBarChart2,
    description:
      "Built a trading journal and stock screener with Angular, Node.js, and PostgreSQL. Implemented rule-based screening with SMA, EMA, VWAP, volume, and breakout indicators, plus dashboards to review trade performance.",
  },
  {
    title: "FoodNexa",
    Icon: FiCoffee,
    description:
      "Developing a management platform for cafés and restaurants with Angular, Node.js, and PostgreSQL. Designing tenant isolation, user permissions, and subscription-based licensing.",
  },
];

function Projects() {
  return (
    <Container fluid className="project-section portfolio-page">
      <Particle />
      <Container>
        <h1 className="project-heading">My <strong className="purple">Projects</strong></h1>
        {[
          ["Professional projects", professionalProjects],
          ["Personal projects", personalProjects],
        ].map(([heading, projects]) => (
          <section key={heading} className="project-group">
            <h2 className="h4">{heading}</h2>
            <Row className="g-4 justify-content-center">
              {projects.map((project) => (
                <Col key={project.title} md={6} xl={4}>
                  <ProjectCard {...project} />
                </Col>
              ))}
            </Row>
          </section>
        ))}
      </Container>
    </Container>
  );
}

export default Projects;

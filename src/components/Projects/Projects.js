import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import microservice from "../../Assets/Projects/ms.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import machineMon from "../../Assets/Projects/mm.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="DPS Admin Module"
              description="Designed and developed a comprehensive Admin Module using Angular and Node.js with role-based access, dynamic master management, and key modules like recipe, planning, quality, and breakdown management. Integrated Oracle work order sync and real-time alerts for efficient administrative control across the production system."
              // ghLink="https://github.com/soumyajit4419/Chatify"
              // demoLink="https://chatify-49.web.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="DPS Operational Module"
              description="Developed a real-time Operational Module using Angular and Node.js to streamline shop-floor activities, integrate live machine data via OPCUA/MQTT, enable RFID/QR-based traceability, push recipes to PLCs, manage plan orders, control machine access, log downtimes, and automate label printing with Zebra printers."
              // ghLink="https://github.com/soumyajit4419/Bits-0f-C0de"
              // demoLink="https://blogs.soumya-jit.tech/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="DPS Insights – Dashboards & Reports"
              description="Developed an Insights Module featuring interactive dashboards (machine summary, line‑level OEE, detailed machine view) with action‑driven navigation, plus advanced reports (downtime, OEE trends, production, cycle time, utilization, process parameters, Pareto). Enabled real‑time analytics and historical insights to drive informed operational decisions."
              // ghLink="https://github.com/soumyajit4419/Editor.io"
              // demoLink="https://editor.soumya-jit.tech/"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={microservice}
              isBlog={false}
              title="Micro services"
              description="Built Node.js microservices for third-party system integration, including real-time SPC data capture, TCP/IP and WebSocket-based machine communication, secure file transfers, and machine heartbeat monitoring to ensure accurate downtime tracking and reliable production data exchange."
              // ghLink="https://github.com/soumyajit4419/Plant_AI"
              // demoLink="https://plant49-ai.herokuapp.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={machineMon}
              isBlog={false}
              title="Machine Monitoring"
              description="Developed a custom Node.js connector for Oracle DB integration to sync work orders, enabling real-time machine monitoring and performance analytics. Delivered dashboards and predictive insights to enhance operational awareness, identify bottlenecks, and optimize equipment utilization."
              // ghLink="https://github.com/soumyajit4419/AI_For_Social_Good"
              // demoLink="https://www.youtube.com/watch?v=dQw4w9WgXcQ&ab_channel=RickAstley" <--------Please include a demo link here
            />
          </Col>

          {/* <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Face Recognition and Emotion Detection"
              description="Trained a CNN classifier using 'FER-2013 dataset' with Keras and tensorflow backened. The classifier sucessfully predicted the various types of emotions of human. And the highest accuracy obtained with the model was 60.1%.
              Then used Open-CV to detect the face in an image and then pass the face to the classifer to predict the emotion of a person."
              ghLink="https://github.com/soumyajit4419/Face_And_Emotion_Detection"
              // demoLink="https://blogs.soumya-jit.tech/"      <--------Please include a demo link here 
            />
          </Col> */}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;

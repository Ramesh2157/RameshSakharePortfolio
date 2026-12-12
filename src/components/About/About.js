import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Techstack from "./Techstack";
import AboutCard from "./AboutCard";
import laptopImg from "../../Assets/about.png";

function About() {
  return (
    <Container fluid className="about-section portfolio-page">
      <Particle />
      <Container>
        <Row className="align-items-center justify-content-center pb-4">
          <Col md={7}>
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Know Who <strong className="purple">I'M</strong>
            </h1>
            <AboutCard />
          </Col>
          <Col md={5} className="about-img">
            <img src={laptopImg} alt="" className="img-fluid" />
          </Col>
        </Row>
        <h2 className="project-heading">
          Professional <strong className="purple">Skillset</strong>
        </h2>

        <Techstack />
      </Container>
    </Container>
  );
}

export default About;

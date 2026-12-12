import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">

            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm a <b className="purple">full-stack developer</b> with 5+ years
              of experience building web applications with Angular, Java,
              Node.js, Express.js, and PostgreSQL.
              <br />
              <br />
              At <b className="purple">Greenovative Energy</b>, I build energy
              monitoring and efficiency analytics applications with Angular,
              .NET, and PostgreSQL. I migrated the application from Angular 16
              to Angular 20 and work on sensor dashboards, configurable
              analytics filters, and frontend performance.
              <br />
              <br />
              My previous work includes Industry 4.0 applications, real-time
              machine data streaming with Apache Kafka, and production
              traceability.
            </p>

          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">

            <h1>LET'S CONNECT</h1>
            <p>
              I'm always open to collaboration, conversation, or just geeking out about tech.  
              <br />
              Feel free to <span className="purple">connect</span> with me on your favorite platform!
            </p>

            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Ramesh2157"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/ramesh-sakhare-110321204/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/rs_20_10/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;

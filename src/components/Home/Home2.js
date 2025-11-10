import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            {/* <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I fell in love with programming and I have at least learnt
              something, I think… 🤷‍♂️
              <br />
              <br />I am fluent in classics like
              <i>
                <b className="purple"> C++, Javascript and Go. </b>
              </i>
              <br />
              <br />
              My field of Interest's are building new &nbsp;
              <i>
                <b className="purple">Web Technologies and Products </b> and
                also in areas related to{" "}
                <b className="purple">
                  Industry 4.O (IIOT)
                </b>
              </i>
              <br />
              <br />
              Whenever possible, I also apply my passion for developing products
              with <b className="purple">Node.js</b> and
              <i>
                <b className="purple">
                  {" "}
                  Modern Javascript Library and Frameworks
                </b>
              </i>
              &nbsp; like
              <i>
                <b className="purple"> Angular And React.js</b>
              </i>
            </p> */}

            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              My journey in software started with curiosity and turned into a passion for solving real-world problems with clean and scalable code.
              <br />
              <br />
              I specialize in building robust full-stack applications using
              <i>
                <b className="purple"> Angular, Node.js, and PostgreSQL</b>
              </i>,
              with strong experience in designing RESTful APIs and microservices.
              <br />
              <br />
              I'm particularly excited about
              <i>
                <b className="purple"> Industrial IoT (IIoT) and Industry 4.0 solutions</b>,
              </i>
              developing platforms that help manufacturing environments achieve real-time monitoring, analytics, and automation.
              <br />
              <br />
              Beyond coding, I enjoy crafting user-centric products using modern tools like
              <i>
                <b className="purple"> React.js, Angular, and Express.js</b>
              </i>,
              and constantly strive to write secure, scalable, and maintainable code.
              <br />
              <br />
              Currently serving as a <b className="purple">Senior Angular Developer</b> and
              <i> <b className="purple">Scrum Master</b> </i>,
              I’m deeply involved in delivering high-performance enterprise applications that impact lives.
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
            {/* <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p> */}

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
              {/* <li className="social-icons">
                <a
                  href="https://twitter.com/Soumyajit4419"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiOutlineTwitter />
                </a>
              </li> */}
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

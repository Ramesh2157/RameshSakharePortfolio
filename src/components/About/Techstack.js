import React from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiPython,
  DiGit,
  DiJava,
  DiHtml5,
  DiCss3,
  DiNpm,
  DiNginx,
  DiAngularSimple,
  DiMysql,
  DiSqllite,
  DiDocker,
  DiBitbucket,
} from "react-icons/di";
import {
  SiRedis,
  SiFirebase,
  SiNextdotjs,
  SiSolidity,
  SiPostgresql,
} from "react-icons/si";
import { TbBrandGolang } from "react-icons/tb";

// HTML,CSS,SCSS,JS,npm, nodejs, react, angular, postgresql, sql,orcle, suppbase,firebase,
// sqllite, MQTT, Dockker,render
function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiHtml5 />
        <strong className="tooltip-text purple">Html5</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiCss3 />
        <strong className="tooltip-text purple">Css</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiJavascript1 />
        <strong className="tooltip-text purple">JavaScript</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiNpm />
        <strong className="tooltip-text purple">NPM</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiNginx />
        <strong className="tooltip-text purple">Nginx</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiNodejs />
        <strong className="tooltip-text purple">NodeJS</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiReact />
        <strong className="tooltip-text purple">React</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiAngularSimple />
        <strong className="tooltip-text purple">Angular</strong>
      </Col>
      {/* <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiMongodb />
        <strong className="tooltip-text purple">SQLite</strong>
      </Col> */}
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiDocker />
        <strong className="tooltip-text purple">Docker</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiGit />
        <strong className="tooltip-text purple">Git</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiBitbucket />
        <strong className="tooltip-text purple">Bitbucket</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <SiFirebase />
        <strong className="tooltip-text purple">Firebase</strong>
      </Col>
      {/* <Col xs={4} md={2} className="tech-icons tooltip-container">
        <SiRedis />
        <strong className="tooltip-text purple">SQLite</strong>
      </Col> */}
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <SiPostgresql />
        <strong className="tooltip-text purple">Postgresql</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiMysql />
        <strong className="tooltip-text purple">Mysql</strong>
      </Col>
      <Col xs={4} md={2} className="tech-icons tooltip-container">
        <DiSqllite />
        <strong className="tooltip-text purple">SQLite</strong>
      </Col>
    </Row>
  );
}

export default Techstack;

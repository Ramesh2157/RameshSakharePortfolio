import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiAngularSimple,
  DiCss3,
  DiGit,
  DiHtml5,
  DiJava,
  DiJavascript1,
  DiNodejs,
} from "react-icons/di";
import {
  SiApachekafka,
  SiBitbucket,
  SiDotnet,
  SiExpress,
  SiGrafana,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  ["HTML5", DiHtml5],
  ["CSS3", DiCss3],
  ["JavaScript", DiJavascript1],
  ["TypeScript", SiTypescript],
  ["Angular", DiAngularSimple],
  ["Node.js", DiNodejs],
  ["Express.js", SiExpress],
  ["Java", DiJava],
  [".NET", SiDotnet],
  ["PostgreSQL", SiPostgresql],
  ["Apache Kafka", SiApachekafka],
  ["Grafana", SiGrafana],
  ["Tailwind CSS", SiTailwindcss],
  ["Git", DiGit],
  ["Bitbucket", SiBitbucket],
];

function Techstack() {
  return (
    <Row as="ul" className="list-unstyled justify-content-center pb-5 mb-0">
      {skills.map(([name, Icon]) => (
        <Col as="li" key={name} xs={4} md={2} className="tech-icons tooltip-container" title={name}>
          <Icon aria-hidden="true" focusable="false" />
          <span className="tooltip-text purple">{name}</span>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;

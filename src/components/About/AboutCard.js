import React from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function AboutCard() {
  return (
    <Card className="quote-card-view text-start">
      <Card.Body>
        <div className="blockquote mb-0">
          <p>
            Hey there! I'm <strong className="purple">Ramesh Sakhare</strong>,
            a full-stack developer from <strong className="purple">Pune, India</strong>
            {" "}with over five years of experience.
          </p>
          <p>
            I'm a <strong className="purple">Software Developer at Greenovative Energy</strong>,
            where I build energy monitoring dashboards and efficiency analytics
            with Angular, .NET, and PostgreSQL.
          </p>
          <p>
            My earlier work includes industrial IoT applications, Java
            microservices, and real-time machine data streaming with Kafka.
            I earned my Bachelor of Engineering from Savitribai Phule Pune University.
          </p>
          <Link to="/resume" className="purple">View my résumé</Link>
        </div>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;

import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        {/* <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Ramesh Sakhare </span>
            from <span className="purple"> Bhubaneswar, India.</span>
            <br />
            I am currently employed as a software developer at Juspay.
            <br />
            I have completed Integrated MSc (IMSc) in Maths and Computing at BIT
            Mesra.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Ramesh Sakhare</footer>
        </blockquote> */}

        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hey there! I'm <span className="purple">Ramesh Sakhare</span> from 
            <span className="purple"> Pune, India</span>.
            <br />
            <br />
            I’m a passionate <b className="purple">Full Stack Developer</b> with over 4+ years of experience, currently working as a 
            <b className="purple"> Senior Angular Developer</b> at Samprama Digitek.
            <br />
            I hold a degree in Bachelor of Engineering from Savitribai Phule Pune University and specialize in crafting smart web applications using
            <b className="purple"> Angular, React, Node.js, Java, and PostgreSQL</b>.
            <br />
            <br />
            Beyond the world of code, you’ll often find me diving into other things I love:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Exploring new tech trends & building side projects
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing clean, scalable code (and helping others do the same)
            </li>
            <li className="about-activity">
              <ImPointRight /> Long rides, travel & good coffee ☕
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)", marginTop: "1rem" }}>
            "Build with purpose. Code with passion."
          </p>
          <footer className="blockquote-footer">Ramesh Sakhare</footer>
        </blockquote>

      </Card.Body>
    </Card>
  );
}

export default AboutCard;

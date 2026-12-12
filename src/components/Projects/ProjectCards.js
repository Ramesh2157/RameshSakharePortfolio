import React from "react";
import Card from "react-bootstrap/Card";

function ProjectCards({ title, description, Icon }) {
  return (
    <Card className="project-card-view h-100">
      <div className="project-preview" aria-hidden="true">
        <div className="project-preview-screen">
          <div className="project-preview-illustration">
            <Icon focusable="false" />
            <div className="project-preview-panels" />
          </div>
        </div>
      </div>
      <Card.Body>
        <Card.Title as="h3">{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;

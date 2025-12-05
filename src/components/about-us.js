import React from "react";
import Container from "./Container";

const About = ({ title, subtitle }) => {
  return (
    <Container>
    <div className="about-us">
      
      <div className="about-info">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      </div>
    </div>
    </Container>
  );
};

export default About;
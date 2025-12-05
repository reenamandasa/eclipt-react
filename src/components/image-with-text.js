import React from "react";
import Container from "./Container";
import "./image-with-text.css";

const ImageWithText = ({ image, title, subtitle }) => {
  return (
     <Container>
    <div className="img-with-text">
      <div className="img-banner">
      <img src={image} alt="banner" className="banner-img" />
      </div>
      <div className="img-with-text-info">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      </div>
    </div>
    </Container>
  );
};

export default ImageWithText;
import React from "react";
import Container from "./Container";

const Banner = ({ image, title, subtitle, url, buttontext, className  }) => {
  return (
    <div className={`banner-section ${className}`}>
      <img src={image} alt="banner" className="banner-img" />
      <div className="banner-info">
    <Container>
      
        <h1>{title}</h1>
      <p>{subtitle}</p>
      <a href={url} className="banner-button">{buttontext}</a>
      </Container>
      </div>
    </div>
  );
};

export default Banner;

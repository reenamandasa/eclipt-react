import React from "react";
import "./logoList.css";
import truck from "./truck.svg"; 
import madeinEU from "./madeinEU.svg";
import card from "./card1.svg";
import Container from "./Container";

const LogoListSection = () => {
  const items = [
    {
      image: truck,
      title: "Refund policy",
      subtitle: "All about your return",
    },
    {
      image: madeinEU,
      title: "Made with care",
      subtitle: "We believe in building better",
    },
    {
      image: card,
      title: "A team with a goal",
      subtitle: "Real people making great products",
    },
  ];

  return (
    <Container>
    <div className="logo-section">
      {items.map((item, index) => (
        <div className="logo-box" key={index}>
          <img src={item.image} className="icon-img" alt={item.title} />
          <h3>{item.title}</h3>
          <p>{item.subtitle}</p>
        </div>
       
      ))}
    </div>
     </Container>
  );
};

export default LogoListSection;

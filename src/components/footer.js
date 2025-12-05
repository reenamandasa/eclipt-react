import React from "react";
import logo1 from "./image-Photoroom.avif"; 
import Container from "./Container";


export default function Footer() {
  return (
    
    <footer style={{ background: "#000", color: "#fff", padding: "60px 0" }}>
         <Container>
      <div className="container" style={{ maxWidth: "1300px", margin: "0 auto" }}>
        
        <div 
          style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            flexWrap: "wrap", 
            gap: "40px" 
          }}
        >

          <div>
            <img 
              src={logo1}
              alt="Logo" 
              style={{ width: "150px", marginBottom: "30px" }} 
            />

            <div style={{ display: "flex", gap: "20px" }}>

            </div>
          </div>

          <div>
            <h4 style={headingStyle}>Quick links</h4>
            <ul style={listStyle}>
              <li><a style={linkStyle} href="/">Contact</a></li>
              <li><a style={linkStyle} href="/">About Us</a></li>
              <li><a style={linkStyle} href="/">News</a></li>
            </ul>
          </div>

          <div>
            <h4 style={headingStyle}>Policies</h4>
            <ul style={listStyle}>
              <li><a style={linkStyle} href="/">Privacy Policy</a></li>
              <li><a style={linkStyle} href="/">Refund Policy</a></li>
              <li><a style={linkStyle} href="/">Terms of Service</a></li>
            </ul>
          </div>

          <div style={{ maxWidth: "350px" }}>
            <h4 style={headingStyle}>Never miss a thing</h4>
            <p style={{ color: "#ccc", marginBottom: "15px" }}>
              Get exclusive deals and early access to new products.
            </p>

            <input 
              type="email" 
              placeholder="Email" 
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "4px",
                border: "1px solid #444",
                background: "transparent",
                color: "#fff",
                marginBottom: "10px"
              }}
            />

            <button 
              style={{
                width: "100%",
                padding: "12px",
                background: "#fff",
                color: "#000",
                fontWeight: "bold",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Subscribe
            </button>
          </div>
        </div>

      </div>   
       </Container>
    </footer>

  );
}

const headingStyle = {
  fontSize: "18px",
  marginBottom: "15px",
  fontWeight: "bold"
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  lineHeight: "32px"
};

const linkStyle = {
  color: "#ccc",
  textDecoration: "none"
};



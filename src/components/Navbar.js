// import React from "react";

// export default function Navbar(props) {
//   return (
//     <nav className="navbar navbar-expand-lg bg-body-tertiary">
//       <div className="container-fluid">
//         <a className="navbar-brand" href="/">{props.title}</a>

//         <button 
//           className="navbar-toggler" 
//           type="button" 
//           data-bs-toggle="collapse" 
//           data-bs-target="#navbarSupportedContent" 
//           aria-controls="navbarSupportedContent" 
//           aria-expanded="false" 
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item">
//               <a className="nav-link active" aria-current="page" href="/">{props.home}</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="/">About</a>
//             </li>
//              <li className="nav-item">
//               <a className="nav-link" href="/">About</a>
//             </li>
//           </ul>

          
//         </div>
//       </div>
//     </nav>
//   );
// }
import React from "react";
import "./navbar.css";
import logo from './logo.webp';
import SearchIcon from "./search.png";
import UserIcon from "./2 (2).svg";
import CartIcon from "./cart-2.png";
import Container from "./Container";

export default function Navbar() {

  const menuItems = [
    "Home",
    "Shop All",
    "Men's",
    "Women's",
    "Kids",
    "Bestseller",
    "New In",
    "Sale",
    "Contact",
    "About Us",
    "News"
  ];

  return (
    <Container>        

    <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <a className="navbar-brand" href="/">
          <img src={logo} alt="logo" width="135px" />
        </a>

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {menuItems.map((item, index) => (
              <li className="nav-item" key={index}>
                <a className="nav-link" href="/">{item}</a>
              </li>
            ))}
          </ul>
            <div className="d-flex align-items-center gap-4">
            <img src={SearchIcon} alt="search" style={{ width: "22px", cursor: "pointer" }} />
            <img src={UserIcon} alt="user" style={{ width: "22px", cursor: "pointer" }} />
            <img src={CartIcon} alt="cart" style={{ width: "22px", cursor: "pointer" }} />
          </div>
        </div>

      

    </nav></Container>
  );
}


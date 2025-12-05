import React from "react";

export default function Container({ children, maxWidth = "1300px", padding = "20px" }) {
  return (
    <div
      style={{
        maxWidth: maxWidth,
        paddingLeft: padding,
        paddingRight: padding,
        margin: "0 auto",
        width: "100%",
      }}
    >
      {children}
    </div>
  );
}

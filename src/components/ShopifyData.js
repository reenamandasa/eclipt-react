// src/components/ShopifyData.js
import React from "react";
import Container from "./Container";

const ShopifyData = ({ shopData, productTitles }) => {
  return (
    <div style={{ padding: "20px" }}>
      <Container>
      {shopData ? (
        <div>
          <h2>Shopify Shop Info:</h2>
          <p><strong>Name:</strong> {shopData.data.shop.name}</p>
          <p><strong>Description:</strong> {shopData.data.shop.description}</p>
        </div>
      ) : (
        <p>Loading Shopify data...</p>
      )}

      <div style={{ paddingTop: "20px" }}>
        <h1>All Product Titles</h1>
        {productTitles.length > 0 ? (
          <ul>
            {productTitles.map((title, index) => (
              <li key={index}>{title}</li>
            ))}
          </ul>
        ) : (
          <p>Loading products...</p>
        )}
      </div>
      </Container>
    </div>
  );
};

export default ShopifyData;

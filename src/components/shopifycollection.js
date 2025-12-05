import React, { useEffect, useState } from "react";
import { fetchCollections } from "../shopify";
import "./ShopifyCollection.css"; // styling file
import Container from "./Container";

const ShopifyCollection = () => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    fetchCollections().then(data => setCollections(data));
  }, []);

  return (
    <div className="collection-section">
      <Container>
      <h2 className="collection-title">Shop by Category</h2>
      <div className="collection-grid">
        {collections.map(collection => (
              <a 
      key={collection.id} 
      href={`/collections/${collection.handle}`} 
      className="collection-item collection-item-url"
    >
<div key={collection.id} className="collection-item">
            {collection.image && (
              <img
                src={collection.image.url}
                alt={collection.image.altText || collection.title}
                className="collection-image"
              />
            )}
            <div className="collection-name">{collection.title}</div>
          </div> </a>
        ))}
      </div>
      </Container>
    </div>
  );
};

export default ShopifyCollection;

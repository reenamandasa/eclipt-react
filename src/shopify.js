// src/shopify.js

export const fetchShopifyData = async () => {
  const query = `
    {
      shop {
        name
        description
      }
    }
  `;

  try {
    const response = await fetch(`${process.env.REACT_APP_SHOPIFY_STORE_URL}/api/2025-10/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": process.env.REACT_APP_SHOPIFY_STOREFRONT_TOKEN
      },
      body: JSON.stringify({ query })
    });

    if (!response.ok) {
      console.error("HTTP error:", response.status);
      const text = await response.text();
      console.log("Response text:", text);
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
};

// Add this new function and export it
export const fetchAllProducts = async () => {
  const query = `
    {
      products(first: 50) {
        edges {
          node {
            id
            title
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(`${process.env.REACT_APP_SHOPIFY_STORE_URL}/api/2025-10/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": process.env.REACT_APP_SHOPIFY_STOREFRONT_TOKEN
      },
      body: JSON.stringify({ query })
    });

    if (!response.ok) {
      console.error("HTTP error:", response.status);
      const text = await response.text();
      console.log("Response text:", text);
      return [];
    }

    const data = await response.json();
    const products = data.data.products.edges.map(edge => edge.node.title);
    return products;
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
};

// src/shopify.js

export const fetchCollections = async () => {
  const query = `
    {
      collections(first: 10) {
        edges {
          node {
            id
            title
            handle
            description
            image {
              url
              altText
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(`${process.env.REACT_APP_SHOPIFY_STORE_URL}/api/2025-10/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": process.env.REACT_APP_SHOPIFY_STOREFRONT_TOKEN
      },
      body: JSON.stringify({ query })
    });

    if (!response.ok) {
      console.error("HTTP error:", response.status);
      const text = await response.text();
      console.log("Response text:", text);
      return [];
    }

    const data = await response.json();
    const collections = data.data.collections.edges.map(edge => edge.node);
    return collections;
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
};


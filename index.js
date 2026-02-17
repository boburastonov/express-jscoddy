let products = [
  { id: 1, name: "Malibu", price: 100 },
  { id: 2, name: "Mojito", price: 120 },
  { id: 3, name: "Pina Colada", price: 150 },
  { id: 4, name: "Tequila Sunrise", price: 130 },
  { id: 5, name: "Margarita", price: 110 },
  { id: 6, name: "Daiquiri", price: 140 },
  { id: 7, name: "Negroni", price: 160 },
  { id: 8, name: "Old Fashioned", price: 120 },
  { id: 9, name: "Cosmopolitan", price: 150 },
  { id: 10, name: "Mojito", price: 120 },
];

import express from "express";

const app = express();
app.listen(8080, () => {
  console.log("Server started on port 8080, http://localhost:8080");
});

app.get("/products", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 3;

    const start = (page - 1) * limit;
    const end = page * limit;

    const paginatedProducts = products.slice(start, end);

    res.json({
      page: parseInt(page),
      limit: parseInt(limit),
      totalProducts: products.length,
      data: paginatedProducts,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.get("/filter", (req, res) => {
  const minPrice = parseInt(req.query.minPrice) || 0;
  const maxPrice = parseInt(req.query.maxPrice) || Infinity;

  const filteredProducts = products.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice,
  );

  res.json({
    minPrice,
    maxPrice,
    totalProducts: filteredProducts.length,
    data: filteredProducts,
  });
});

app.get("/search", (req, res) => {
  let { query, minPrice, maxPrice, limit, page } = req.query;

  query = query?.toLowerCase() || "";
  const min = parseInt(minPrice) || 0;
  const max = parseInt(maxPrice) || Infinity;
  const lim = parseInt(limit) || products.length;
  const pg = parseInt(page) || 1;

  let result = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query) &&
      product.price >= min &&
      product.price <= max,
  );

  const start = (pg - 1) * lim;
  const end = pg * lim;
  result = result.slice(start, end);

  res.json({
    query,
    minPrice,
    maxPrice,
    limit: lim,
    page: pg,
    totalProducts: result.length,
    data: result,
  });
});

// function getUsers() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve([{ name: "John" }, { name: "Jane" }]);
//         }, 2000);
//     });
// }

// getUsers().then((users) => console.log(users));

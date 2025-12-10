const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// GET
app.get("/items", (req, res) => {
  res.json({ method: "GET", message: "Items fetched successfully" });
});

// POST
app.post("/items", (req, res) => {
  res.json({ method: "POST", message: "Item created", body: req.body });
});

// PUT
app.put("/items/:id", (req, res) => {
  res.json({ method: "PUT", message: `Item ${req.params.id} updated`, body: req.body });
});

// PATCH (genelde UPDATE yerine kullanılır)
app.patch("/items/:id", (req, res) => {
  res.json({ method: "PATCH", message: `Item ${req.params.id} partially updated`, body: req.body });
});

// DELETE
app.delete("/items/:id", (req, res) => {
  res.json({ method: "DELETE", message: `Item ${req.params.id} deleted` });
});

// HEAD (genelde metadata için)
app.head("/items", (req, res) => {
  res.set("X-Custom-Header", "HeadRequest");
  res.status(200).end();
});

// OPTIONS (hangi metodların desteklendiğini döner)
app.options("/items", (req, res) => {
  res.set("Allow", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS");
  res.send();
});

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});


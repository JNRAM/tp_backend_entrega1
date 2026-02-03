const express = require("express"); // llamo a la librería express
const app = express(); // creo la app / servidor
const PORT = 8080; // puerto que pide el TP

// middleware para poder leer JSON en POST y PUT
app.use(express.json());

/* =========================
   PRODUCTOS
   ========================= */

// uso let porque voy a agregar, modificar y borrar
let products = [
  {
    id: 1,
    title: "Teclado",
    description: "Teclado mecánico",
    code: "TEC123",
    price: 15000,
    status: true,
    stock: 10,
    category: "Periféricos",
    thumbnails: []
  }
];

// obtener todos los productos
app.get("/api/products", (req, res) => {
  res.json(products);
});

// obtener producto por id
app.get("/api/products/:pid", (req, res) => {
  const pid = Number(req.params.pid); // id desde la url
  const product = products.find(p => p.id === pid);

  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }

  res.json(product);
});

// agregar producto
app.post("/api/products", (req, res) => {
  const {
    title,
    description,
    code,
    price,
    status,
    stock,
    category,
    thumbnails
  } = req.body;

  if (!title || !description || !code || !price || stock === undefined || !category) {
    return res.status(400).send("Faltan datos obligatorios");
  }

  const newProduct = {
    id: products.length + 1, // id autogenerado
    title,
    description,
    code,
    price,
    status: status ?? true,
    stock,
    category,
    thumbnails: thumbnails || []
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// modificar producto
app.put("/api/products/:pid", (req, res) => {
  const pid = Number(req.params.pid);
  const product = products.find(p => p.id === pid);

  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }

  // actualizo solo lo que viene en el body (NO el id)
  const {
    title,
    description,
    code,
    price,
    status,
    stock,
    category,
    thumbnails
  } = req.body;

  if (title !== undefined) product.title = title;
  if (description !== undefined) product.description = description;
  if (code !== undefined) product.code = code;
  if (price !== undefined) product.price = price;
  if (status !== undefined) product.status = status;
  if (stock !== undefined) product.stock = stock;
  if (category !== undefined) product.category = category;
  if (thumbnails !== undefined) product.thumbnails = thumbnails;

  res.json(product);
});

// eliminar producto
app.delete("/api/products/:pid", (req, res) => {
  const pid = Number(req.params.pid);
  const index = products.findIndex(p => p.id === pid);

  if (index === -1) {
    return res.status(404).send("Producto no encontrado");
  }

  products.splice(index, 1);
  res.send("Producto eliminado correctamente");
});

/* =========================
   CARRITOS
   ========================= */

// array de carritos
let carts = [];

// crear carrito
app.post("/api/carts", (req, res) => {
  const newCart = {
    id: carts.length + 1, // id autogenerado
    products: []
  };

  carts.push(newCart);
  res.status(201).json(newCart);
});

// obtener carrito por id
app.get("/api/carts/:cid", (req, res) => {
  const cid = Number(req.params.cid);
  const cart = carts.find(c => c.id === cid);

  if (!cart) {
    return res.status(404).send("Carrito no encontrado");
  }

  res.json(cart.products);
});

// agregar producto al carrito
app.post("/api/carts/:cid/product/:pid", (req, res) => {
  const cid = Number(req.params.cid);
  const pid = Number(req.params.pid);

  const cart = carts.find(c => c.id === cid);
  if (!cart) {
    return res.status(404).send("Carrito no encontrado");
  }

  const product = products.find(p => p.id === pid);
  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }

  const productInCart = cart.products.find(p => p.product === pid);

  if (productInCart) {
    productInCart.quantity += 1;
  } else {
    cart.products.push({
      product: pid,
      quantity: 1
    });
  }

  res.json(cart);
});

// levanto el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});

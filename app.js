const express = require("express");
const app = express();
const PORT = 3000;

const productsData=require("./data");



app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});

// html rutas

function generateHTML(title, products) {
  return `
    <html>
      <head>
        <meta charset="UTF-8">
        <title>${title}</title>
      </head>
      <body>
        <h1>${title}</h1>
        <p>Total productos: ${products.length}</p>
        <ul>
          ${products.map(product => `
            <li>
              ${product.name} - ${product.price}€ - Stock: ${product.stock}
            </li>
          `).join("")}
        </ul>
        <a href="/">Volver al inicio</a>
      </body>
    </html>
  `;
}
//html menu
app.get("/", (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>Bienvenido a la tienda</h1>
        <ul>
          <li><a href="/electronica">Electrónica</a></li>
          <li><a href="/ropa">Ropa</a></li>
          <li><a href="/hogar">Hogar</a></li>
          <li><a href="/productos">Todos los productos</a></li>
          <li><a href="/productos/baratos">Productos baratos</a></li>
          <li><a href="/productos/caros">Productos caros</a></li>
        </ul>
      </body>
    </html>
  `);
});

//categorias de productos

function getProductsByCategory(category) {
  return productsData.filter(product => product.category === category);
}

app.get("/electronica", (req, res) => {
  const products = getProductsByCategory("electrónica");
  res.send(generateHTML("Productos de Electrónica", products));
});

app.get("/ropa", (req, res) => {
  const products = getProductsByCategory("ropa");
  res.send(generateHTML("Productos de Ropa", products));
});

app.get("/hogar", (req, res) => {
  const products = getProductsByCategory("hogar");
  res.send(generateHTML("Productos de Hogar", products));
});
//ruta todos
app.get("/productos", (req, res) => {
  res.send(generateHTML("Todos los productos", productsData));
});

//ruta baratos
app.get("/productos/baratos", (req, res) => {
  const baratos = productsData.filter(product => product.price < 100);
  res.send(generateHTML("Productos baratos (<100€)", baratos));
});
//ruta caros
app.get("/productos/caros", (req, res) => {
  const caros = productsData.filter(product => product.price >= 100);
  res.send(generateHTML("Productos caros (>=100€)", caros));
});



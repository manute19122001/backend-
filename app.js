
import express from "express";
import {engine} from "express-handlabers";
import {Server} from "socket-io"
import path from "node:path";
import realtime from ""
import viewrouter from "./router/view.js";
import productos from "./src/productos/product.js"
import realtime from "./src/productos/realtime.js"
const servidor = express()
const PORT = 8080;


app.use(express.static(path.join(process.cwd(),"src", "public")));

app.engine("handlebars",engine());
app.set("view engine","handlebars");
app.use ("view",path.join(process.cwd(), "src", "views"));
app.use-("/realtime",realtime);

servidor.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})







const serverSocket = new Server(serverHttp);

let productos = [...productos];

serverSocket.on("connection", (socket) => {
  console.log("Gente conectada", socket.id);
  socket.emit("productos", productos);

  socket.on("newproducto", (data) => {
    productos.push(data);
    serverSocket.emit("productos", productos);
  });

  socket.on("eliminarproducto", (id) => {
    productos = productos.filter((p) => p.id !== id);
    serverSocket.emit("productos", productos);
  });
});









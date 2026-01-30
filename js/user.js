// Buscamos el contenedor donde se mostrarán los productos.
// Si este elemento existe, significa que estamos en menu.html
const productsContainer = document.getElementById("products");


// Array que funciona como carrito temporal.
// Aquí se guardan los productos que el usuario agrega.
// Vive solo mientras la página está abierta.
let cart = [];


// Si existe el contenedor de productos,
// llamamos a la función que carga los productos desde la API
if(productsContainer){
  loadProducts();
}


// =======================================
// FUNCIÓN PARA CARGAR PRODUCTOS DEL SERVIDOR
// =======================================
async function loadProducts(){

  // Llamamos a getProducts() (de api.js)
  // Trae todos los productos desde JSON Server
  const products = await getProducts();

  // Mostramos productos en consola (solo para depuración)
  console.log(products);


  // Si el array está vacío, mostramos mensaje
  if(products.length === 0){
    productsContainer.innerHTML =
      `<p class="text-gray-400">No products yet.</p>`;
    return;
  }


  // Limpiamos el contenedor antes de pintar
  productsContainer.innerHTML = "";


  // Recorremos todos los productos recibidos
  products.forEach(product => {

    // Creamos una tarjeta HTML por cada producto
    // data-id guarda el id del producto en el botón
    productsContainer.innerHTML += `
      <div class="bg-white rounded-xl shadow p-4">
        <h3 class="font-semibold">${product.name}</h3>
        <p class="text-green-500 font-bold">$${product.price}</p>

        <button
          data-id="${product.id}"
          class="mt-3 w-full bg-green-500 text-white py-2 rounded addBtn">
          Add
        </button>
      </div>
    `;
  });


  // Buscamos todos los botones "Add"
  document.querySelectorAll(".addBtn").forEach(btn=>{

    // A cada botón le agregamos evento click
    btn.addEventListener("click",()=>{

      // Imprimimos el id del producto (debug)
      console.log("CLICK", btn.dataset.id);

      // Llamamos función para agregar producto al carrito
      addToCart(btn.dataset.id);
    });
  });

}


// =======================================
// AGREGA PRODUCTO AL CARRITO
// =======================================
function addToCart(id){

  // Buscamos el botón que tenga ese id
  // luego subimos al div padre (card del producto)
  const product = [...document.querySelectorAll(".addBtn")]
    .find(b=>b.dataset.id==id)
    .closest("div");


  // Creamos objeto producto y lo guardamos en carrito
  cart.push({
    id, // id del producto
    name: product.querySelector("h3").innerText, // nombre
    price: Number(product.querySelector("p").innerText.replace("$",""))
    // precio convertido a número
  });


  // Actualizamos la vista del carrito
  renderCart();
}


// Buscamos la caja donde se renderiza el carrito
const orderBox = document.querySelector(".border-t");


// =======================================
// RENDERIZA EL CARRITO
// =======================================
function renderCart(){

  // Si el carrito está vacío mostramos mensaje
  if(cart.length === 0){
    orderBox.innerHTML = `<p class="text-gray-400">No items</p>`;
    return;
  }

  // Variable para sumar total
  let total = 0;

  // Limpiamos carrito visual
  orderBox.innerHTML = "";


  // Recorremos productos del carrito
  cart.forEach(p => {

    // Sumamos precios
    total += Number(p.price);

    // Pintamos cada producto
    orderBox.innerHTML += `
      <div class="flex justify-between text-sm">
        <span>${p.name}</span>
        <span>$${p.price}</span>
      </div>
    `;
  });


  // Agregamos total y botón confirmar
  orderBox.innerHTML += `
    <hr class="my-2">

    <div class="flex justify-between font-semibold">
      <span>Total</span>
      <span>$${total}</span>
    </div>

    <button
      onclick="createOrder()"
      class="w-full bg-green-500 text-white rounded py-2 mt-3">
      Confirm Order
    </button>
  `;
}


// =======================================
// CREA LA ORDEN EN JSON SERVER
// =======================================
function createOrder(){

  // Recuperamos usuario logueado
  const session = JSON.parse(localStorage.getItem("session"));


  // Construimos objeto orden
  const order = {
    userId: session.id,           // usuario que compra
    products: cart,              // productos
    total: cart.reduce((sum,p)=>sum+p.price,0), // suma total
    status: "pending",           // estado inicial
    createdAt: new Date().toISOString() // fecha
  };


  // Enviamos orden a JSON Server
  fetch("http://localhost:3000/orders",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify(order)
  });


  alert("Order created successfully!");

  // Vaciar carrito
  cart=[];

  // Redibujar carrito
  renderCart();
}

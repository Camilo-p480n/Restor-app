/*
====================================
DASHBOARD DEL USUARIO
Solo se ejecuta en user-dashboard.html
====================================
*/

// Buscamos el contenedor donde van las órdenes.
// Ese div tiene la clase lg:col-span-2
// El ":" se escapa con "\\"
const ordersBox = document.querySelector(".lg\\:col-span-2");


// Si existe, estamos en user-dashboard.html
if (ordersBox) {
  loadMyOrders();
}


/*
====================================
FUNCION PRINCIPAL
====================================
*/
async function loadMyOrders() {

  // Recuperamos usuario logueado desde localStorage
  const session = JSON.parse(localStorage.getItem("session"));

  // Traemos TODAS las órdenes desde JSON Server
  const orders = await getOrders();

  // Filtramos SOLO las del usuario actual
  const myOrders = orders.filter(o =>
  o.userId === session.id &&
  o.status !== "delivered" &&
  o.status !== "cancelled"
);
  // Pintamos título
  ordersBox.innerHTML =
    "<h2 class='font-bold text-xl mb-4'>My Orders</h2>";


  // Si no hay órdenes
  if (myOrders.length === 0) {
    ordersBox.innerHTML += "<p class='text-gray-400'>No orders yet</p>";
    return;
  }


  /*
  ==============================
  RECORREMOS ORDENES
  ==============================
  */
  myOrders.forEach(order => {

    ordersBox.innerHTML += `
      <div class="bg-white rounded-xl p-4 flex justify-between mb-3">
        <span>#${order.id}</span>
        <span class="text-gray-400">${order.status}</span>
      </div>
    `;
  });


  /*
  ==============================
  CONTADOR PERFIL
  ==============================
  */

  const count = document.querySelector(".ordersCount");

  // mostramos cantidad de pedidos
  count.innerText = myOrders.length;
}

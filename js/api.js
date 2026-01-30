// URL base de nuestro JSON Server
const API_URL = "http://localhost:3000";

/*
Trae TODOS los usuarios
Usamos async/await porque fetch es asincrono
*/
async function getUsers() {
  const response = await fetch(`${API_URL}/users`);
  return response.json();
}

/*
Crear usuario nuevo
Recibe un objeto user
*/
async function createUser(user) {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });

  return response.json();
}


// ================= PRODUCTOS =================

// traer todos los productos
async function getProducts(){
  const res = await fetch(`${API_URL}/products`);
  return res.json();
}

// ================= ORDENES =================

async function getOrders(){
  const res = await fetch(`${API_URL}/orders`);
  return res.json();
}



// ================= ADMIN =================

// actualizar estado orden
async function updateOrder(id, status){
  return fetch(`${API_URL}/orders/${id}`,{
    method:"PATCH",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify({status})
  });
}

// crear producto
async function createProduct(product){
  return fetch(`${API_URL}/products`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify(product)
  });
}

// eliminar producto
async function deleteProduct(id){
  return fetch(`${API_URL}/products/${id}`,{
    method:"DELETE"
  });
}

// actualizar producto
async function updateProduct(id,data){
  return fetch(`${API_URL}/products/${id}`,{
    method:"PATCH",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify(data)
  });
}

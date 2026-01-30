/*
=================================
ADMIN DASHBOARD - CRUD COMPLETO
=================================
*/

// ================= ELEMENTOS =================
const usersAdmin = document.getElementById("usersAdmin");


const ordersTable = document.getElementById("orders");
const productsAdmin = document.getElementById("productsAdmin");

const totalOrders = document.querySelectorAll(".text-xl")[0];
const pendingOrders = document.querySelectorAll(".text-xl")[1];
const revenue = document.querySelectorAll(".text-xl")[2];

const createBtn = document.getElementById("createProductBtn");

let editingId = null;


// ================= INIT =================

if(ordersTable){
  loadAdminData();
  loadUsersAdmin();

}


// ================= CARGAR DASHBOARD =================

async function loadAdminData(){

  const orders = await getOrders();

  renderMetrics(orders);
  renderOrders(orders);
  loadProductsAdmin();
}


// ================= METRICAS =================

function renderMetrics(orders){

  totalOrders.innerText = orders.length;

  pendingOrders.innerText =
    orders.filter(o=>o.status==="pending").length;

  const total = orders.reduce((sum,o)=>sum+o.total,0);

  revenue.innerText = `$${total}`;
}


// ================= TABLA ORDENES =================

function renderOrders(orders){

  ordersTable.innerHTML="";

  orders.forEach(o=>{

    ordersTable.innerHTML+=`
      <tr class="border-b">
        <td>#${o.id}</td>
        <td>${o.userId}</td>
        <td>
          <select onchange="changeStatus('${o.id}',this.value)"
          class="border rounded p-1">

            <option ${o.status=="pending"?"selected":""}>pending</option>
            <option ${o.status=="preparing"?"selected":""}>preparing</option>
            <option ${o.status=="delivered"?"selected":""}>delivered</option>
            <option ${o.status=="cancelled"?"selected":""}>cancelled</option>

          </select>
        </td>
        <td>$${o.total}</td>
      </tr>
    `;
  });
}


// ================= CAMBIAR ESTADO =================

function changeStatus(id,status){

  updateOrder(id,status).then(()=>{
    loadAdminData();
  });
}


// ================= LISTAR PRODUCTOS =================

async function loadProductsAdmin(){

  if(!productsAdmin) return;

  const products = await getProducts();

  productsAdmin.innerHTML="";

  products.forEach(p=>{

    productsAdmin.innerHTML+=`
      <tr class="border-b">
        <td>${p.name}</td>
        <td>$${p.price}</td>
        <td class="space-x-2">

          <button onclick="editProduct('${p.id}','${p.name}',${p.price})"
          class="text-blue-500">Edit</button>

          <button onclick="removeProduct('${p.id}')"
          class="text-red-500">Delete</button>

        </td>
      </tr>
    `;
  });
}



// ================= CREAR / EDITAR PRODUCTO =================

if(createBtn){

  createBtn.addEventListener("click", async ()=>{

    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;

    if(!name || !price){
      alert("Fill all fields");
      return;
    }

    const product = {
      name,
      price:Number(price)
    };

    // EDITAR
    if(editingId){

      await updateProduct(editingId,product);

      alert("Product updated");

      editingId=null;

      createBtn.innerText="Create Product";

    }else{

      // CREAR
      await createProduct(product);

      alert("Product created");
    }

    // limpiar inputs
    document.getElementById("productName").value="";
    document.getElementById("productPrice").value="";

    loadProductsAdmin();
  });

}


// ================= ELIMINAR PRODUCTO =================

function removeProduct(id){

  if(!confirm("Delete product?")) return;

  deleteProduct(id).then(()=>{
    loadProductsAdmin();
  });

}


// ================= EDITAR PRODUCTO =================

function editProduct(id,name,price){

  editingId = id;

  document.getElementById("productName").value = name;
  document.getElementById("productPrice").value = price;

  createBtn.innerText="Update Product";
}

// ================= USERS ADMIN =================

// traer usuarios
async function getUsers(){
  const res = await fetch(`${API_URL}/users`);
  return res.json();
}

// eliminar usuario
async function deleteUser(id){
  return fetch(`${API_URL}/users/${id}`,{
    method:"DELETE"
  });
}

// actualizar rol
async function updateUserRole(id,role){
  return fetch(`${API_URL}/users/${id}`,{
    method:"PATCH",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify({role})
  });
}

// ================= USERS ADMIN =================

async function loadUsersAdmin(){

  if(!usersAdmin) return;

  const users = await getUsers();

  usersAdmin.innerHTML="";

  users.forEach(u=>{

    usersAdmin.innerHTML+=`
      <tr class="border-b">
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>
          <select onchange="changeRole('${u.id}',this.value)"
          class="border rounded p-1">

            <option ${u.role=="user"?"selected":""}>user</option>
            <option ${u.role=="admin"?"selected":""}>admin</option>

          </select>
        </td>

        <td>
          <button onclick="removeUser('${u.id}')"
          class="text-red-500">Delete</button>
        </td>
      </tr>
    `;
  });
}


// cambiar rol
function changeRole(id,role){

  updateUserRole(id,role).then(()=>{
    alert("Role updated");
  });

}


// eliminar usuario
function removeUser(id){

  if(!confirm("Delete user?")) return;

  deleteUser(id).then(()=>{
    loadUsersAdmin();
  });

}


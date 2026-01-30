const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async e => {
    e.preventDefault();

    // capturamos valores del formulario
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // obtenemos usuarios existentes
    const users = await getUsers();

    // validamos email duplicado
    const exists = users.find(u => u.email === email);

    if (exists) {
      alert("Email already exists");
      return;
    }

    // creamos usuario nuevo
    const newUser = {
      name,
      email,
      password,
      role: "user"
    };

    await createUser(newUser);

    alert("User created!");

    location.href = "./login.html";
  });
}


// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();

    // capturamos datos del login
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // traemos todos los usuarios
    const users = await getUsers();

    // buscamos coincidencia
    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid credentials");
      return;
    }

    /*
    Guardamos sesión completa en localStorage
    localStorage mantiene datos aun cerrando navegador
    */
    localStorage.setItem("session", JSON.stringify(user));

    // redireccion segun rol
    if (user.role === "admin") {
      location.href = "./admin.html";
    } else {
      location.href = "./menu.html";
    }
  });
}

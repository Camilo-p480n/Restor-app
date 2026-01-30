// ===============================
// PROTECCION DE SESION
// ===============================

const session = JSON.parse(localStorage.getItem("session"));

// si no hay sesión → login
if (!session) {
  window.location.href = "/pages/login.html";
}


// ===============================
// LOGOUT (esperar DOM)
// ===============================
document.addEventListener("DOMContentLoaded", () => {

  const logoutBtn = document.getElementById("logout");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("session");
      window.location.href = "/pages/login.html";
    });
  }

});

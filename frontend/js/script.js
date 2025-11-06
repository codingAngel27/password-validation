async function validatePassword() {
  const password = document.getElementById("password").value;
  const resultDiv = document.getElementById("result");

  const response = await fetch("http://localhost:3000/password/validate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });

  const data = await response.json();

  resultDiv.innerHTML = `
    <p><strong>Valida:</strong> ${data.valida ? "Si" : "No"}</p>
    <p class="strength ${data.fuerza}">Seguridad: ${data.fuerza}</p>
    ${data.errores.length > 0 ? "<ul>" + data.errores.map(e => `<li>${e}</li>`).join('') + "</ul>" : ""}
  `;
}

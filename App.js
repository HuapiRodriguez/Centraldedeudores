async function buscar() {
  const cuil = document.getElementById("cuil").value.trim();
  const out = document.getElementById("result");
  const err = document.getElementById("error");

  err.textContent = "";
  out.innerHTML = "";

  if (!cuil) {
    err.textContent = "Ingresá un CUIL/CUIT válido.";
    return;
  }

  const url = `https://api.bcra.gob.ar/centraldedeudores/v1.0/Deudas/Historicas/${cuil}`;

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("Error en el API");

    const data = await resp.json();

    if (!data.results) {
      err.textContent = "No se encontraron datos para este CUIL/CUIT.";
      return;
    }

    renderResultado(data.results);

  } catch (e) {
    err.textContent = "No se pudo obtener información del BCRA.";
  }
}

function renderResultado(data) {
  const out = document.getElementById("result");

  let html = `
    <div class="result-card">
      <h2>${data.denominacion}</h2>
      <p><strong>Identificación:</strong> ${data.identificacion}</p>
  `;

  data.periodos.forEach(p => {
    html += `
      <h3>Periodo: ${p.periodo}</h3>
      <table>
        <tr><td><b>Entidad</b></td><td><b>Situación</b></td><td><b>Monto</b></td></tr>
    `;
    p.entidades.forEach(e => {
      html += `
        <tr>
          <td>${e.entidad}</td>
          <td>${e.situacion}</td>
          <td>${e.monto}</td>
        </tr>
      `;
    });

    html += `</table>`;
  });

  html += `</div>`;

  out.innerHTML = html;
}
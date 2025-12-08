async function buscar() {
  const cuil = document.getElementById("cuil").value.trim();
  const error = document.getElementById("error");
  const resultado = document.getElementById("resultado");

  error.innerText = "";
  resultado.innerHTML = "";

  if (!cuil) {
    error.innerText = "Ingresá un CUIL/CUIT válido.";
    return;
  }

  try {
    const url = `https://api.bcra.gob.ar/centraldedeudores/v1.0/Deudas/Historicas/${cuil}`;
    const res = await fetch(url);

    if (!res.ok) throw new Error("Error en la API");

    const data = await res.json();
    mostrarResultado(data);

  } catch (e) {
    error.innerText = "No pudimos consultar la API. Mostramos datos demo.";
    mostrarDemo(cuil);
  }
}

function mostrarResultado(data) {
  const resultado = document.getElementById("resultado");

  let html = `
    <div class="result-card">
      <h2>${data.results.denominacion}</h2>
      <p>Identificación: ${data.results.identificacion}</p>
  `;

  data.results.periodos.forEach(p => {
    html += `<h3>Período ${p.periodo}</h3><table>`;
    p.entidades.forEach(e => {
      html += `<tr><td>${e.entidad}</td><td>Situación ${e.situacion}</td><td>$${e.monto}</td></tr>`;
    });
    html += `</table>`;
  });

  html += `</div>`;
  resultado.innerHTML = html;
}

function mostrarDemo(cuil) {
  const demo = {
    results: {
      identificacion: cuil,
      denominacion: "USUARIO DEMO",
      periodos: [
        {
          periodo: "202510",
          entidades: [
            { entidad: "Banco Ejemplo S.A.", situacion: 1, monto: 12450 },
            { entidad: "Financiera Sol S.R.L.", situacion: 2, monto: 32000 }
          ]
        }
      ]
    }
  };

  mostrarResultado(demo);
    }

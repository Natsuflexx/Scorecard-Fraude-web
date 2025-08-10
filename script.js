document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("fraudeForm");
    const resultadoDiv = document.getElementById("resultado");

    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // Evita recargar la página

        // Obtener todos los valores de los campos del formulario
        const formData = new FormData(form);
        const jsonData = {};

        formData.forEach((value, key) => {
            // Convertir a número si es posible
            const numValue = Number(value);
            jsonData[key] = isNaN(numValue) ? value : numValue;
        });

        // Mostrar que se está procesando
        resultadoDiv.textContent = "Calculando puntuación...";

        console.log("Datos enviados:", jsonData);

        try {
            const response = await fetch("https://scorecard-fraude.onrender.com/predecir/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(jsonData)
            });

            if (!response.ok) {
                throw new Error(`Error en la API: ${response.status}`);
            }

            const data = await response.json();

            // Mostrar el resultado
            resultadoDiv.innerHTML = `
                <strong>Puntuación:</strong> ${Math.round(data.puntuacion ?? data.score ?? 0)}
                ${
                  (data.puntuacion ?? data.score) > 620 
                    ? '<span style="color: green;">No existe Riesgo</span>' 
                    : (data.puntuacion ?? data.score) >= 580 
                      ? '<span style="color: orange;">Próximo a ser Riesgoso</span>' 
                      : '<span style="color: red;">Posible Riesgo</span>'
                }
            `;

        } catch (error) {
            resultadoDiv.innerHTML = `
                <span style="color: red;">Error: ${error.message}</span>
            `;
        }
    });
});

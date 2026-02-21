const cepLookup = document.querySelector("cep-lookup");

const form = document.getElementById("demo-form");
const output = document.getElementById("output");

// Evento disparado quando a consulta é bem-sucedida
cepLookup.addEventListener("cep-lookup:success", (e) => console.info(e.detail));

// Evento disparado quando a consulta é mal-sucedida
cepLookup.addEventListener("cep-lookup:error", (e) => console.error(e.detail));

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // A propriedade expõe os dados atuais do componente
    const cepLookupValue = cepLookup.value;

    if (!cepLookupValue.cep) {
        console.warn("Informe um CEP válido antes de enviar.");
        return;
    }

    // FormData para simular model binding em backends
    const formData = new FormData();

    Object.entries(cepLookupValue).forEach(([key, value]) => formData.append(key, value));

    output.textContent = "Enviando...";

    // httpbin é usado apenas para demonstrar o payload enviado
    try {
        const response = await fetch("https://httpbin.org/post", {
            method: "POST",
            body: formData,
        });

        if (!response.ok) throw new Error("Erro HTTP");

        const data = await response.json();

        output.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        console.error(err);
    }
});

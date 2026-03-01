// Seleção de elementos 

const multiplicationForm = document.querySelector("#multiplication-form");
const numberInput = document.querySelector("#number");
const multiplicationInput = document.querySelector("#multiplicator");

const numerador = document.querySelector("#chosenNumber");

const multiplicationTable = document.querySelector("#multiplication-operations");

// Funções 

const createTable = (number, multiplicatorNumber) => {

    multiplicationTable.innerHTML = "";

    for(i = 1; i <= multiplicatorNumber; i++) {

        const result = number * i;

        const template = `
        <div class="row">
            <div class="operation">
                ${number} x ${i} = 
            </div>
            <div class="result">
                ${result}
            </div>
        </div>
        `;

        const parser = new DOMParser(); // Invoca o DOM Object

        const htmlTemplate = parser.parseFromString(
            template, "text/html"
        );
        // Transforma uma String em DOM Object <elementHTML></elementHTML>

        const row = htmlTemplate.querySelector(".row");

        multiplicationTable.appendChild(row); 
        
        // Inseri o elemento recém-criado 
        // em outro elemento já existente no DOM Object.

        numerador.textContent = number;
    }
}

// Eventos 
multiplicationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const multiplicationNumber = +numberInput.value;

    const multiplicatorNumber = +multiplicationInput.value;

    if (!multiplicationNumber || !multiplicatorNumber) {
        return Toastify({
            text: "Informe um número para calcular uma tabuada...",
            duration: 3000,
            destination: "#",
            newWindow: true,
            close: true,
            gravity: "top", // `top` or `bottom`
            position: "left", // `left`, `center` or `right`
            stopOnFocus: true, // Prevents dismissing of toast on hover
            style: {
                background: "linear-gradient(to right, #e53c3cff, #df8f26ff)",
            }
            }).showToast();
    }

    createTable(multiplicationNumber, multiplicatorNumber);
})
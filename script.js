const URL = "https://potterapi-fedeperin.vercel.app/es/houses";

const boton = document.getElementById("botonCasa");
const casaInfo = document.getElementById("casaInfo");
const nombreUsuario = document.getElementById("nombre");
const fecha = document.getElementById("fechaNacimiento");

let casas = [];

const imagenes ={
    "Gryffindor": "Filled-Gryffindor.svg",
    "Slytherin": "Filled-Slytherin.svg",
    "Ravenclaw": "Filled-Ravenclaw.svg",
    "Hufflepuff": "Filled-Hufflepuff.svg"
};

fetch(URL)
.then(response => response.json())
.then(data => {
    casas = data;
});

boton.addEventListener("click", () => {

    if (nombreUsuario.value === "" || fecha.value === ""){
        Swal.fire({
            title: "Campos incompletos",
            text: "Debes completar tu nombre y tu fecha de nacimiento.",
            icon: "warning",
            confirmButtonText: "OK"
        });
        return;
    }

    const casaAzar = casas[Math.floor(Math.random() * casas.length)]; 
    //math.random() siempre devuelve un número menor que 1, multiplico por casas.length y redondeo con math.floor()
    //que redondea un número hacia abajo al entero más cercano entonces tendré 0,1,2 y 3

    casaInfo.innerHTML = `
    <h2>${nombreUsuario.value}, tu casa es: <br><strong>${casaAzar.house}${casaAzar.emoji}</strong></h2>
    <img src="${imagenes[casaAzar.house]}" style="width:200px; margin:10px 0;">
    <p><strong>Fundador:</strong> ${casaAzar.founder}</p>
    <p><strong>Animal:</strong> ${casaAzar.animal}</p>
    <p><strong>Colores:</strong> ${casaAzar.colors}</p>
    `;
});
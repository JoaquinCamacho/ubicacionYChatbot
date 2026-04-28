import {intenciones} from "./intenciones.js"

const coordenadas = document.querySelector("#coordenadas")
const botonUbi = document.querySelector("#buttonUbi")
const botonBorrar = document.querySelector("#buttonBorrar")


const chat = document.querySelector("#chat")
const formulario = document.querySelector("#form")
const input = document.querySelector("#input")

botonUbi.addEventListener("click" ,mostrarUbicacion)
botonBorrar.addEventListener("click" ,borrarUbicacion)

function mostrarUbicacion(){
    coordenadas.textContent= "Cargando..."
    navigator.geolocation.getCurrentPosition(success, error)
    
}

function borrarUbicacion(){
    coordenadas.textContent= ""
    
}

function success(position){

    const latitud = position.coords.latitude
    const longitud = position.coords.longitude

    coordenadas.textContent = `Latitud : ${latitud} - Longitud ${longitud}`

    const map = L.map('map').setView([latitud, longitud], 16);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([latitud, longitud]).addTo(map)
        .bindPopup("Te encuentras aca")
        .openPopup();
}

function error(){
    coordenadas.textContent = "No se pudo conseguir la ubi"
}




/*CHATBOT*/





function hablaUsuario(respuesta){
    const texto = document.createElement("p")
    texto.textContent = "🧑: " + respuesta
    chat.appendChild(texto)
}


function hablaBot(respuesta) {
    const texto = document.createElement("p")
    texto.textContent= "🤖: " + respuesta
    chat.appendChild(texto)
}

function detectarIntencion(mensajeUsuario){
    const mensaje = mensajeUsuario.toLowerCase();

    const intencion = intenciones.find(i =>
        i.palabras.some(p => mensaje.includes(p))
    );

    if (!intencion) return "No entendí tu consulta 🤔";

    const respuestas = intencion.respuestas;
    const random = Math.floor(Math.random() * respuestas.length);

    return respuestas[random];
}

formulario.addEventListener("submit", enviarMensaje)

function enviarMensaje(e){
    e.preventDefault()

    const mensaje = input.value.trim()

    if(!mensaje){
        return;
    }

    hablaUsuario(mensaje)

    const respuesta = detectarIntencion(mensaje)
    hablaBot(respuesta)

    input.value = ""
}
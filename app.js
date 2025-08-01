const inputAmigo = document.getElementById("amigo");
const listaAmigos =[];
const ListaAmigos = document.getElementById ("listaAmigos");
const Resultado = document.getElementById("resultado");
function agregarAmigo() {
    ListaAmigos.innerHTML += `<li>${inputAmigo.value}</li>`; 
    if (inputAmigo.value){
     }
    else {
        alert("ingresa un nombre válido")
    }
    listaAmigos.push(inputAmigo.value);
  
};

function sortearAmigo(){
    const random = Math.floor(Math.random() * listaAmigos.length);
    const amigoSecreto = listaAmigos[random];
    Resultado.innerHTML = `<li>Tu amigo secreto es: ${amigoSecreto}</li>`;
}
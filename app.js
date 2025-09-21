// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Array para Almacenar los Amigos
let amigos =[];
// Implementacion de funcion para agregar amigos
function agregarAmigo(){
    let nombre = document.getElementById('amigo').value;
        if (nombre === ""){
            alert("Por favor, inserte el nombre de un amigo");
            return;
        }

    // Actualizar array de amigos
    amigos.push(nombre);

    document.getElementById('amigo').value = '';

    actualizarListaAmigo();

}

// Funcion Actualizar lista de amigos
function actualizarListaAmigo(){
    
    let lista = document.getElementById('listaAmigos');

    
    limpiarValores('listaAmigos');

    // Recorrer el array de amigos y crear elementos de lista
    for ( let i = 0; i < amigos.length; i++ ){
        // Crear un elemento de lista
        let li = document.createElement('li');
        li.textContent = amigos[i];
        //Agregar elementos a la lista
        lista.appendChild(li);
    }
    limpiarValores('resultado');
}

function sortearAmigo(){
    //validar amigos disponibles
    if (amigos.length === 0){
        alert("No hay amigos para sortear");
        return;
    }

        // Generar un indice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    //console.log(indiceAleatorio);

    // Obtener el nombre del amigo sorteado
    let amigoSorteado = amigos[indiceAleatorio];
    //console.log(amigoSorteado);

    // Mostrar el resulado
    limpiarValores('listaAmigos');
    document.getElementById('resultado').innerHTML = `El amigo secreto sorteado es: ${amigoSorteado}`;

}
// Función para limpiar valores mostrados al usuario
function limpiarValores(id) {
    document.getElementById(id).innerHTML = '';
}
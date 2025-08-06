// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombreAmigo=[];

function agregarAmigo() {
    let nombre= document.getElementById('amigo').value; 

    if (nombre=='') {
      alert('Introduzca un nombre válido');  
    } else{
        nombreAmigo.push(nombre);
        
        limpiarCaja();
    }
    listarAmigos();
    console.log(nombreAmigo);
    
}

function limpiarCaja() {
    document.querySelector('#amigo').value='';
    
}

function listarAmigos() {
    let listAmigos= document.getElementById('listaAmigos');

    listAmigos.innerHTML='';

    console.log(listAmigos);
    for (let i = 0; i < nombreAmigo.length; i++){

        let element = document.createElement('li');
        element.textContent= nombreAmigo[i];
        listAmigos.appendChild(element);
      
    }
    
}

function sortearAmigo() {

    let indiceAmigo=[];
    let amigosSorteado=document.getElementById('resultado');
   amigosSorteado.innerHTML='El amigo sorteado es:';
    
    if(nombreAmigo.length==''){
        alert("Introduce nombres de tus amigos para realizar el sorteo");
    }
    
    indiceAmigo=Math.floor(Math.random()*nombreAmigo.length);
   let sorteado=nombreAmigo[indiceAmigo];
   let elemento= document.createElement('li');
   elemento.textContent=nombreAmigo[indiceAmigo];
   amigosSorteado.appendChild(elemento);

   

   console.log(sorteado);
}

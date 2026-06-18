const numeros = [20,30,10,35,33,55,60];
let quantidadePares = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0){ 
            quantidadePares++;
        }
    }
    console.log ("A quantidade de números pares é:  " + quantidadePares);
     
    
let numeros = [0,4,789,30,40,50]
menorNumero = 0;

for (let i = 0; i < numeros.length; i++){
    if( numeros[i] < menorNumero) {
        menorNumero=numeros[i]
    }
}
console.log ("O menor numero é: "+ menorNumero);
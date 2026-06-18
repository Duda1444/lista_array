let numeros = [1,4,789,30,40,50]
maiorNumero = 0;

for (let i = 0; i < numeros.length; i++){
    if( numeros[i] > maiorNumero) {
        maiorNumero=numeros[i]
    }
}
console.log ("O maior numero é: "+ maiorNumero);
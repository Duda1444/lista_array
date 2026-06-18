const notas = [8.5,6.0,5.0,8.0,8.5];
let notasBoas = 0;

for (let i = 0; i < notas.length; i++){
    if (notas[i] >= 7){
        notasBoas++;
    }
}
console.log ("Você possui " + notasBoas + " notas boas!!")
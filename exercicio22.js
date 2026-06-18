let produtos = ["pastel","suco","coxinha","bala"];
let produtoProcurado = "coxinha";
let encontrado = "produto não encontrado";

for (let p of produtos) {
    if (p === produtoProcurado){
        encontrado = "Porduto encontrado!!";
        break
    }
}
console.log ("encontrado!!! parabéns!");
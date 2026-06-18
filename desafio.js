let produtos = [ "salgado","suco","coxinha","bolo","pastel"];
console.log ("LISTA INICIAL!!!");
for (let i = 0; i < produtos.length; i++) {
    console.log(produtos[i]);
}

produtos.push ("pipoca");
produtos.shift();
produtos[1] = "refrigerante"

console.log ("\n --LISTA ATUALIZADA!!!--")
for (let i = 0; i < produtos.length; i++) {
    console.log(produtos[i]);
}
console.log("\nQuantidade total de produtos: " + produtos.length);

// 8 e 9. Procurando se o produto "Coxinha" existe na lista
if (produtos.includes("Coxinha")) {
    console.log("Resultado da busca: Sim, a Coxinha foi encontrada na lista!");
} else {
    console.log("Resultado da busca: Não, a Coxinha não está na lista.");
}
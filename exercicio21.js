const notas = [5, 7, 9, 8, 10, 9]; 

notas.forEach((nota) => { 
  if (nota >= 6) { 
    console.log(`Nota ${nota}: Aprovado`); 
  } else { 
    console.log(`Nota ${nota}: Reprovado`); 
  } 
});

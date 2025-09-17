const express = require("express"); // Importação do modolo para dentro do codigo!
const app = express(); // Estancia do servidor em Sí.

function json() // Criando uma função que contém um array, que carregara um objeto JSON.
{
   var array = [
      { id: 1, name: "programador001dat", address: "New York", profission: "Programmer backend", document: "124.422.534-30", employee: "yes" },
      { id: 2, name: "squareroom_010dat", address: "Paris", profission: "Programmer frontend", document: "432.424.234-32", employee: "no" },
      { id: 3, name: "dalilinux011dat", address: "Texas", profission: "Programmer fullstack", document: "423.234.567-42", employee: "yes"}
   ];
   return array;
};

// ROTA
app.get("/json", (request, response) => {
   response.statusCode = 200;
   response.setHeader("Content-Type", "application/json"); // Tipo de cabeçalho especifico para Javascript Object Notation
   return response.json(json()); // chamando a função dentro da rota /json.
});

// Servidor rodando.
app.listen(3000, () => {
   console.log("oOo...... API JSON ......oOo\n");
   console.log("http://localhost:3000/json");
});



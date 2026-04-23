const express = require('express'); 
const app = express(); 
const eventoRoutes = require('./routes/eventoRoutes');  
 
// Middleware para interpretar JSON no corpo das requisições 
app.use(express.json()); 
app.use(express.static('public'))
 
// Aplica as rotas de usuário com o prefixo '/eventos' 
// O caminho '/' no eventoRoutes.js se torna '/eventos' aqui. 
app.use('/eventos', eventoRoutes);  
 
// Inicia o servidor na porta 3000 
app.listen(3000, () => { 
    console.log('Servidor rodando em http://localhost:3000/eventos'); 
}); 
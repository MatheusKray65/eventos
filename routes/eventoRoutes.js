// routes/eventoRoutes.js 
const express = require('express'); 
const router = express.Router(); 
const eventoController = require('../controllers/eventoController'); 

// Lista todos os eventos
router.get('/', eventoController.getEventos); 

// Busca eventos por nome ou id
router.get('/buscar', eventoController.searchEventos); 
 
// Cria um novo evento (espera nome, descricao, preco, quantidade no body)
router.post('/', eventoController.createEvento); 
 
// Atualiza um evento pelo ID (espera nome, descricao, preco, quantidade no body)
router.put('/:id', eventoController.updateEvento); 
 
// Remove um evento pelo ID
router.delete('/:id', eventoController.deleteEvento); 
 
module.exports = router;
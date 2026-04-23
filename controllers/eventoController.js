// controllers/eventoController.js
const eventoModel = require('../models/eventoModel'); 

// 1. READ (GET /eventos) - Buscar todos 
exports.getEventos = async (req, res) => { 
  try { 
    const eventos = await eventoModel.findAll(); 
    res.json(eventos);  
  } catch (err) { 
    console.error('Erro ao buscar eventos:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar eventos' }); 
  } 
}; 

// 1.1 READ (GET /eventos/buscar?tipo=nome&valor=...) - Buscar por nome ou id
exports.searchEventos = async (req, res) => {
  const { tipo, valor } = req.query;

  if (!tipo || !valor) {
    return res.status(400).json({ error: 'Parâmetros tipo e valor são obrigatórios.' });
  }

  if (tipo !== 'nome' && tipo !== 'id') {
    return res.status(400).json({ error: 'Tipo deve ser "nome" ou "id".' });
  }

  try {
    let eventos;
    if (tipo === 'nome') {
      eventos = await eventoModel.findByName(valor);
    } else {
      eventos = await eventoModel.findById(parseInt(valor));
    }
    res.json(eventos);
  } catch (err) {
    console.error('Erro ao buscar eventos:', err);
    res.status(500).json({ error: 'Erro interno ao buscar eventos' });
  }
}; 

// 2. CREATE (POST /eventos) - Criar novo 
exports.createEvento = async (req, res) => { 
    // Extraímos os campos do corpo da requisição
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!nome || !organizador || !data_evento || !capacidade || !tipo || !descricao) { 
        return res.status(400).json({ error: 'Todos os campos (nome, organizador, data_evento, capacidade, tipo, descricao) são obrigatórios.' }); 
    } 

    try { 
        // Passamos os campos para o Model
        const newEvento = await eventoModel.create(nome, organizador, data_evento, capacidade, tipo, descricao); 
        res.status(201).json(newEvento);  
    } catch (err) { 
        console.error('Erro ao criar evento:', err); 
        res.status(500).json({ error: 'Erro interno ao criar evento' }); 
    } 
}; 

// 3. UPDATE (PUT /eventos/:id) - Atualizar existente 
exports.updateEvento = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body; // Captura os novos dados
     
    // Validação mínima
    if (!nome || !organizador || !data_evento || !capacidade || !tipo || !descricao) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updatedEvento = await eventoModel.update(id, nome, organizador, data_evento, capacidade, tipo, descricao); 
         
        if (!updatedEvento) { 
            return res.status(404).json({ error: 'Evento não encontrado.' }); 
        } 

        res.json(updatedEvento);  
    } catch (err) { 
        console.error('Erro ao atualizar evento:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar evento' }); 
    } 
}; 

// 4. DELETE (DELETE /eventos/:id) - Remover existente 
exports.deleteEvento = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedEvento = await eventoModel.delete(id);
        
        if (!deletedEvento) {
            return res.status(404).json({ error: 'Evento não encontrado para exclusão.' });
        }
        
        // Retornamos o evento deletado ou apenas uma mensagem de sucesso
        res.json({ message: 'Evento removido com sucesso', evento: deletedEvento });
    } catch (err) {
        console.error('Erro ao deletar evento:', err);
        res.status(500).json({ error: 'Erro interno ao deletar evento' });
    }
};
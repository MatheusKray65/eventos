// models/eventoModel.js 
const pool = require('../db'); 

// 1. GET (Listar todos)
exports.findAll = async () => { 
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos ORDER BY id'; 
    const result = await pool.query(text); 
    return result.rows;  
};

// 1.1 GET (Buscar por nome)
exports.findByName = async (nome) => {
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos WHERE LOWER(nome) LIKE LOWER($1) ORDER BY id';
    const values = [`%${nome}%`];
    const result = await pool.query(text, values);
    return result.rows;
};

// 1.2 GET (Buscar por id)
exports.findById = async (id) => {
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos WHERE id = $1';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna apenas o objeto do evento
};

// 2. POST (Criar novo)
exports.create = async (nome, organizador, data_evento, capacidade, tipo, descricao) => { 
    const text = `
        INSERT INTO eventos(nome, organizador, data_evento, capacidade, tipo, descricao) 
        VALUES($1, $2, $3, $4, $5, $6) 
        RETURNING *`; 
    const values = [nome, organizador, data_evento, capacidade, tipo, descricao];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

// 3. PUT (Atualizar existente)
exports.update = async (id, nome, organizador, data_evento, capacidade, tipo, descricao) => {
    const text = `
        UPDATE eventos 
        SET nome = $1, organizador = $2, data_evento = $3, capacidade = $4, tipo = $5, descricao = $6 
        WHERE id = $7 
        RETURNING *`;
    const values = [nome, organizador, data_evento, capacidade, tipo, descricao, id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro atualizado ou undefined se não achar o ID
};

// 4. DELETE (Remover registro)
exports.delete = async (id) => {
    const text = 'DELETE FROM eventos WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};
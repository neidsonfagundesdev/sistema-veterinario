-- database.sql - Script para criar o banco de dados

-- Cria o banco (se não existir)
CREATE DATABASE IF NOT EXISTS clinica_veterinaria;
USE clinica_veterinaria;

-- Tabela de clientes (tutores)
CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    cpf VARCHAR(14) UNIQUE,
    email VARCHAR(100),
    endereco VARCHAR(255),
    planoSaude BOOLEAN DEFAULT FALSE,
    nomePlano VARCHAR(100),
    dataCadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de pets
CREATE TABLE IF NOT EXISTS pets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    nome VARCHAR(50) NOT NULL,
    especie VARCHAR(30) NOT NULL,
    idade VARCHAR(10),
    idadeUnidade ENUM('dias', 'meses', 'anos') DEFAULT 'meses',
    corPelagem VARCHAR(50),
    raca VARCHAR(50),
    dataCadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
);

-- Dados de exemplo (opcional)
INSERT INTO clientes (nome, telefone, cpf, email, planoSaude) VALUES
('João Silva', '(11) 99999-9999', '123.456.789-00', 'joao@email.com', TRUE),
('Maria Oliveira', '(11) 88888-8888', '987.654.321-00', 'maria@email.com', FALSE);

INSERT INTO pets (cliente_id, nome, especie, idade, idadeUnidade, corPelagem, raca) VALUES
(1, 'Rex', 'Cachorro', '3', 'anos', 'Preto', 'Labrador'),
(1, 'Mimi', 'Gato', '2', 'meses', 'Branco', 'Siamês'),
(2, 'Luna', 'Cachorro', '1', 'ano', 'Caramelo', 'Vira-lata');

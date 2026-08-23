<?php
// backend/Models/Cliente.php - Model do Cliente

namespace Models;

use Database\Connection;

class Cliente {
    public $id;
    public $nome;
    public $telefone;
    public $cpf;
    public $email;
    public $endereco;
    public $planoSaude;
    public $nomePlano;
    public $dataCadastro;
    public $pets = [];

    // Salva o cliente no banco
    public function save() {
        $conn = Connection::getInstance()->getConnection();
        
        $sql = "INSERT INTO clientes (nome, telefone, cpf, email, endereco, planoSaude, nomePlano) 
                VALUES (:nome, :telefone, :cpf, :email, :endereco, :planoSaude, :nomePlano)";
        
        $stmt = $conn->prepare($sql);
        $stmt->execute([
            ':nome' => $this->nome,
            ':telefone' => $this->telefone,
            ':cpf' => $this->cpf,
            ':email' => $this->email,
            ':endereco' => $this->endereco,
            ':planoSaude' => $this->planoSaude ? 1 : 0,
            ':nomePlano' => $this->nomePlano
        ]);
        
        $this->id = $conn->lastInsertId();
        return $this;
    }

    // Busca todos os clientes
    public static function findAll() {
        $conn = Connection::getInstance()->getConnection();
        $stmt = $conn->query("SELECT * FROM clientes ORDER BY nome");
        $clientes = $stmt->fetchAll();
        
        // Carrega os pets de cada cliente
        foreach ($clientes as &$cliente) {
            $cliente['pets'] = Pet::findByClienteId($cliente['id']);
        }
        
        return $clientes;
    }

    // Busca cliente por ID
    public static function findById($id) {
        $conn = Connection::getInstance()->getConnection();
        $stmt = $conn->prepare("SELECT * FROM clientes WHERE id = :id");
        $stmt->execute([':id' => $id]);
        $cliente = $stmt->fetch();
        
        if ($cliente) {
            $cliente['pets'] = Pet::findByClienteId($cliente['id']);
        }
        
        return $cliente;
    }

    // Busca por termo (nome, CPF, telefone, ou dados do pet)
    public static function search($termo) {
        $conn = Connection::getInstance()->getConnection();
        $termo = "%$termo%";
        
        $sql = "SELECT DISTINCT c.* FROM clientes c 
                LEFT JOIN pets p ON c.id = p.cliente_id 
                WHERE c.nome LIKE :termo 
                   OR c.cpf LIKE :termo 
                   OR c.telefone LIKE :termo
                   OR p.nome LIKE :termo
                   OR p.especie LIKE :termo
                   OR p.raca LIKE :termo
                ORDER BY c.nome";
        
        $stmt = $conn->prepare($sql);
        $stmt->execute([':termo' => $termo]);
        $clientes = $stmt->fetchAll();
        
        foreach ($clientes as &$cliente) {
            $cliente['pets'] = Pet::findByClienteId($cliente['id']);
        }
        
        return $clientes;
    }

    // Atualiza cliente
    public function update() {
        $conn = Connection::getInstance()->getConnection();
        
        $sql = "UPDATE clientes SET 
                    nome = :nome, 
                    telefone = :telefone, 
                    cpf = :cpf, 
                    email = :email, 
                    endereco = :endereco, 
                    planoSaude = :planoSaude, 
                    nomePlano = :nomePlano 
                WHERE id = :id";
        
        $stmt = $conn->prepare($sql);
        return $stmt->execute([
            ':id' => $this->id,
            ':nome' => $this->nome,
            ':telefone' => $this->telefone,
            ':cpf' => $this->cpf,
            ':email' => $this->email,
            ':endereco' => $this->endereco,
            ':planoSaude' => $this->planoSaude ? 1 : 0,
            ':nomePlano' => $this->nomePlano
        ]);
    }

    // Deleta cliente (e seus pets por ON DELETE CASCADE)
    public static function delete($id) {
        $conn = Connection::getInstance()->getConnection();
        $stmt = $conn->prepare("DELETE FROM clientes WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }

    // Conta total de clientes
    public static function count() {
        $conn = Connection::getInstance()->getConnection();
        $stmt = $conn->query("SELECT COUNT(*) as total FROM clientes");
        $result = $stmt->fetch();
        return $result['total'];
    }

    // Estatísticas
    public static function getEstatisticas() {
        $conn = Connection::getInstance()->getConnection();
        
        $stats = [];
        
        // Total de clientes
        $stmt = $conn->query("SELECT COUNT(*) as total FROM clientes");
        $stats['totalClientes'] = (int) $stmt->fetch()['total'];
        
        // Total de pets
        $stmt = $conn->query("SELECT COUNT(*) as total FROM pets");
        $stats['totalPets'] = (int) $stmt->fetch()['total'];
        
        // Clientes com plano
        $stmt = $conn->query("SELECT COUNT(*) as total FROM clientes WHERE planoSaude = 1");
        $stats['clientesComPlano'] = (int) $stmt->fetch()['total'];
        
        // Distribuição por espécie
        $stmt = $conn->query("SELECT especie, COUNT(*) as total FROM pets GROUP BY especie");
        $stats['distribuicaoEspecies'] = $stmt->fetchAll();
        
        return $stats;
    }
}
?>
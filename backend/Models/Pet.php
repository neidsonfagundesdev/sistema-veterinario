<?php
// backend/Models/Pet.php - Model do Pet

namespace Models;

use Database\Connection;

class Pet {
    public $id;
    public $cliente_id;
    public $nome;
    public $especie;
    public $idade;
    public $idadeUnidade;
    public $corPelagem;
    public $raca;
    public $dataCadastro;

    // Salva o pet no banco
    public function save() {
        $conn = Connection::getInstance()->getConnection();
        
        $sql = "INSERT INTO pets (cliente_id, nome, especie, idade, idadeUnidade, corPelagem, raca) 
                VALUES (:cliente_id, :nome, :especie, :idade, :idadeUnidade, :corPelagem, :raca)";
        
        $stmt = $conn->prepare($sql);
        $stmt->execute([
            ':cliente_id' => $this->cliente_id,
            ':nome' => $this->nome,
            ':especie' => $this->especie,
            ':idade' => $this->idade,
            ':idadeUnidade' => $this->idadeUnidade,
            ':corPelagem' => $this->corPelagem,
            ':raca' => $this->raca
        ]);
        
        $this->id = $conn->lastInsertId();
        return $this;
    }

    // Busca pets por cliente
    public static function findByClienteId($clienteId) {
        $conn = Connection::getInstance()->getConnection();
        $stmt = $conn->prepare("SELECT * FROM pets WHERE cliente_id = :cliente_id");
        $stmt->execute([':cliente_id' => $clienteId]);
        return $stmt->fetchAll();
    }

    // Deleta pets de um cliente
    public static function deleteByClienteId($clienteId) {
        $conn = Connection::getInstance()->getConnection();
        $stmt = $conn->prepare("DELETE FROM pets WHERE cliente_id = :cliente_id");
        return $stmt->execute([':cliente_id' => $clienteId]);
    }
}
?>

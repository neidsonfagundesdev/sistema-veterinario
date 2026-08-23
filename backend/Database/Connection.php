<?php
// backend/Database/Connection.php - Conexão com o banco de dados

namespace Database;

use PDO;
use PDOException;

class Connection {
    private static $instance = null;
    private $connection;

    // Construtor privado (Singleton)
    private function __construct() {
        try {
            $this->connection = new PDO(
                "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8",
                DB_USER,
                DB_PASS
            );
            $this->connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->connection->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            die("Erro de conexão com o banco de dados: " . $e->getMessage());
        }
    }

    // Pega a instância única da conexão
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    // Retorna a conexão PDO
    public function getConnection() {
        return $this->connection;
    }

    // Prepara uma query
    public function prepare($sql) {
        return $this->connection->prepare($sql);
    }

    // Último ID inserido
    public function lastInsertId() {
        return $this->connection->lastInsertId();
    }
}
?>
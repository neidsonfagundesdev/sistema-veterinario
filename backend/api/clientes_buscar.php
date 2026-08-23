<?php
// backend/api/clientes_buscar.php - Busca clientes por termo

require_once __DIR__ . '/../config/config.php';

// Autoload para carregar as classes
spl_autoload_register(function ($class) {
    $base_dir = __DIR__ . '/../';
    $file = $base_dir . str_replace('\\', '/', $class) . '.php';
    if (file_exists($file)) {
        require $file;
    }
});

use Models\Cliente;

header('Content-Type: application/json');

try {
    $termo = $_GET['buscar'] ?? '';
    
    if (empty($termo)) {
        $clientes = Cliente::findAll();
    } else {
        $clientes = Cliente::search($termo);
    }
    
    echo json_encode([
        'success' => true,
        'data' => $clientes
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro na busca: ' . $e->getMessage()
    ]);
}
?>
<?php
// backend/api/estatisticas.php - Retorna estatísticas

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
    $stats = Cliente::getEstatisticas();
    
    echo json_encode([
        'success' => true,
        'data' => $stats
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro ao buscar estatísticas: ' . $e->getMessage()
    ]);
}
?>
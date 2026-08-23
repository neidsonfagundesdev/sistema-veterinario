<?php
// backend/api/clientes_deletar.php - Deleta um cliente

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
    $id = $_GET['id'] ?? 0;
    
    if (!$id) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'ID do cliente é obrigatório'
        ]);
        exit;
    }
    
    // Verifica se o cliente existe
    $cliente = Cliente::findById($id);
    if (!$cliente) {
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Cliente não encontrado'
        ]);
        exit;
    }
    
    // Deleta o cliente (pets serão deletados pelo ON DELETE CASCADE)
    Cliente::delete($id);
    
    echo json_encode([
        'success' => true,
        'message' => 'Cliente removido com sucesso!'
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro ao deletar: ' . $e->getMessage()
    ]);
}
?>
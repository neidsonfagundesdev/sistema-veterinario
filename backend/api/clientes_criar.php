<?php
// backend/api/clientes_criar.php - Cadastra um novo cliente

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
use Models\Pet;

header('Content-Type: application/json');

try {
    // Pega os dados do POST (FormData)
    $dados = $_POST;
    
    // Se veio como JSON, decodifica
    if (empty($dados)) {
        $input = file_get_contents('php://input');
        $dados = json_decode($input, true) ?? [];
    }
    
    // ===== VALIDAÇÕES =====
    if (empty($dados['nome']) || empty($dados['telefone'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Nome e telefone são obrigatórios'
        ]);
        exit;
    }
    
    // Pega os pets (podem vir como JSON string ou array)
    $pets = [];
    if (isset($dados['pets'])) {
        if (is_string($dados['pets'])) {
            $pets = json_decode($dados['pets'], true) ?? [];
        } else if (is_array($dados['pets'])) {
            $pets = $dados['pets'];
        }
    }
    
    // Se não veio pelo campo 'pets', tenta pegar os campos individuais
    if (empty($pets) && !empty($_POST['petNome'])) {
        $pets[] = [
            'nome' => $_POST['petNome'] ?? '',
            'especie' => $_POST['petEspecie'] ?? '',
            'idade' => $_POST['petIdade'] ?? '',
            'idadeUnidade' => $_POST['petIdadeUnidade'] ?? 'meses',
            'corPelagem' => $_POST['petCor'] ?? '',
            'raca' => $_POST['petRaca'] ?? ''
        ];
    }
    
    if (empty($pets)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Adicione pelo menos um pet'
        ]);
        exit;
    }
    
    // ===== CRIA O CLIENTE =====
    $cliente = new Cliente();
    $cliente->nome = trim($dados['nome']);
    $cliente->telefone = trim($dados['telefone']);
    $cliente->cpf = trim($dados['cpf'] ?? '');
    $cliente->email = trim($dados['email'] ?? '');
    $cliente->endereco = trim($dados['endereco'] ?? '');
    $cliente->planoSaude = isset($dados['planoSaude']) && ($dados['planoSaude'] === 'true' || $dados['planoSaude'] === true);
    $cliente->nomePlano = trim($dados['nomePlano'] ?? '');
    
    $cliente->save();
    
    // ===== CRIA OS PETS =====
    foreach ($pets as $petData) {
        $pet = new Pet();
        $pet->cliente_id = $cliente->id;
        $pet->nome = trim($petData['nome'] ?? '');
        $pet->especie = trim($petData['especie'] ?? '');
        $pet->idade = trim($petData['idade'] ?? '');
        $pet->idadeUnidade = trim($petData['idadeUnidade'] ?? 'meses');
        $pet->corPelagem = trim($petData['corPelagem'] ?? '');
        $pet->raca = trim($petData['raca'] ?? '');
        $pet->save();
    }
    
    // ===== RESPOSTA =====
    echo json_encode([
        'success' => true,
        'message' => 'Cliente cadastrado com sucesso!',
        'data' => Cliente::findById($cliente->id)
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro ao cadastrar: ' . $e->getMessage()
    ]);
}
?>
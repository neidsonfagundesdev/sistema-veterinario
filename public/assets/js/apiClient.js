// public/assets/js/apiClient.js - Comunicação com o backend

class ApiClient {
    constructor() {
        this.baseUrl = '/backend/api';
    }

    // ===== LISTAR CLIENTES =====
    async listarClientes() {
        try {
            const response = await fetch(`${this.baseUrl}/clientes.php`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erro ao listar clientes:', error);
            return { success: false, message: 'Erro de conexão' };
        }
    }

    // ===== BUSCAR CLIENTES =====
    async buscarClientes(termo) {
        try {
            const response = await fetch(`${this.baseUrl}/clientes_buscar.php?buscar=${encodeURIComponent(termo)}`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erro ao buscar clientes:', error);
            return { success: false, message: 'Erro de conexão' };
        }
    }

    // ===== CRIAR CLIENTE =====
    async criarCliente(dados) {
        try {
            const formData = new FormData();
            
            // Adiciona todos os campos
            Object.keys(dados).forEach(key => {
                if (key === 'pets') {
                    // Pets vão como JSON string
                    formData.append('pets', JSON.stringify(dados.pets));
                } else {
                    formData.append(key, dados[key]);
                }
            });
            
            const response = await fetch(`${this.baseUrl}/clientes_criar.php`, {
                method: 'POST',
                body: formData
            });
            
            return await response.json();
        } catch (error) {
            console.error('Erro ao criar cliente:', error);
            return { success: false, message: 'Erro de conexão' };
        }
    }

    // ===== DELETAR CLIENTE =====
    async deletarCliente(id) {
        try {
            const response = await fetch(`${this.baseUrl}/clientes_deletar.php?id=${id}`, {
                method: 'DELETE'
            });
            return await response.json();
        } catch (error) {
            console.error('Erro ao deletar cliente:', error);
            return { success: false, message: 'Erro de conexão' };
        }
    }

    // ===== ESTATÍSTICAS =====
    async getEstatisticas() {
        try {
            const response = await fetch(`${this.baseUrl}/estatisticas.php`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erro ao buscar estatísticas:', error);
            return { success: false, message: 'Erro de conexão' };
        }
    }
}

// Instância global para ser usada em todo o sistema
const api = new ApiClient();

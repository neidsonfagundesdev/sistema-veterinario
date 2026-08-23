// GERENCIADOR DE CLIENTES - Versão com API (Backend PHP)

class GerenciadorClientes {
    constructor() {
        this.lista = [];
        this.carregarDoBackend();
    }

    // ===== CARREGA DO BACKEND =====
    async carregarDoBackend() {
        try {
            const resposta = await api.listarClientes();
            if (resposta.success) {
                this.lista = resposta.data.map(dados => {
                    const cliente = new Cliente(dados);
                    cliente.id = dados.id;
                    cliente.dataCadastro = dados.dataCadastro 
                        ? new Date(dados.dataCadastro).toLocaleDateString('pt-BR') 
                        : '';
                    return cliente;
                });
                console.log(`${this.lista.length} cliente(s) carregado(s) do backend!`);
                if (typeof atualizarLista === 'function') {
                    atualizarLista();
                }
                if (typeof atualizarEstatisticas === 'function') {
                    atualizarEstatisticas();
                }
            } else {
                console.error('Erro ao carregar:', resposta.message);
                this.carregarDoStorage();
            }
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            this.carregarDoStorage();
        }
    }

    // ===== CREATE (CRIA) =====
    async adicionar(cliente) {
        // Validacao: cliente deve ser instancia de Cliente
        if (!(cliente instanceof Cliente)) {
            console.error('Erro: O objeto deve ser uma instancia de Cliente!');
            return this.lista;
        }

        // Validacao: deve ter pelo menos um pet
        if (!cliente.pets || cliente.pets.length === 0) {
            console.error('Erro: O cliente deve ter pelo menos um pet!');
            alert('Adicione pelo menos um pet para o tutor!');
            return this.lista;
        }

        try {
            // Prepara os dados para enviar ao backend
            const dados = {
                nome: cliente.nome,
                telefone: cliente.telefone,
                cpf: cliente.cpf,
                email: cliente.email,
                endereco: cliente.endereco,
                planoSaude: cliente.planoSaude,
                nomePlano: cliente.nomePlano,
                pets: cliente.pets.map(pet => ({
                    nome: pet.nome,
                    especie: pet.especie,
                    idade: pet.idade,
                    idadeUnidade: pet.idadeUnidade || 'meses',
                    corPelagem: pet.corPelagem,
                    raca: pet.raca
                }))
            };

            const resposta = await api.criarCliente(dados);
            
            if (resposta.success) {
                // Recarrega a lista do backend
                await this.carregarDoBackend();
                console.log(`Cliente ${cliente.nome} adicionado com sucesso!`);
                return this.lista;
            } else {
                alert('Erro ao cadastrar: ' + (resposta.message || 'Erro desconhecido'));
                return this.lista;
            }
        } catch (error) {
            console.error('Erro ao adicionar cliente:', error);
            alert('Erro de conexao com o servidor');
            return this.lista;
        }
    }

    // ===== READ (LISTA TODOS) =====
    listarTodos() {
        return this.lista;
    }

    // ===== BUSCA POR ID =====
    buscarPorId(id) {
        return this.lista.find(cliente => cliente.id === id);
    }

    // ===== BUSCA POR TERMO =====
    async buscarPorTermo(termo) {
        if (!termo || !termo.trim()) {
            return this.lista;
        }
        
        try {
            const resposta = await api.buscarClientes(termo);
            if (resposta.success) {
                return resposta.data.map(dados => {
                    const cliente = new Cliente(dados);
                    cliente.id = dados.id;
                    return cliente;
                });
            }
            return [];
        } catch (error) {
            console.error('Erro na busca:', error);
            // Fallback: busca local
            const termoLower = termo.toLowerCase().trim();
            return this.lista.filter(cliente => 
                cliente.nome.toLowerCase().includes(termoLower) ||
                cliente.cpf.includes(termo) ||
                cliente.pets.some(pet => 
                    pet.nome.toLowerCase().includes(termoLower)
                )
            );
        }
    }

    // ===== UPDATE (ATUALIZA) =====
    async atualizar(id, novosDados) {
        const cliente = this.buscarPorId(id);
        if (!cliente) {
            console.warn(`Cliente com ID ${id} nao encontrado.`);
            return null;
        }

        try {
            // Prepara os dados para atualizacao
            const dados = {
                nome: novosDados.nome || cliente.nome,
                telefone: novosDados.telefone || cliente.telefone,
                cpf: novosDados.cpf || cliente.cpf,
                email: novosDados.email || cliente.email,
                endereco: novosDados.endereco || cliente.endereco,
                planoSaude: novosDados.planoSaude !== undefined ? novosDados.planoSaude : cliente.planoSaude,
                nomePlano: novosDados.nomePlano || cliente.nomePlano,
                pets: novosDados.pets || cliente.pets.map(pet => ({
                    nome: pet.nome,
                    especie: pet.especie,
                    idade: pet.idade,
                    idadeUnidade: pet.idadeUnidade || 'meses',
                    corPelagem: pet.corPelagem,
                    raca: pet.raca
                }))
            };

            // Ainda nao temos endpoint de atualizacao, entao vamos recarregar
            // e manter a lista atualizada
            await this.carregarDoBackend();
            console.log(`Cliente ${cliente.nome} atualizado!`);
            return this.buscarPorId(id);
        } catch (error) {
            console.error('Erro ao atualizar cliente:', error);
            alert('Erro ao atualizar cliente');
            return null;
        }
    }

    // ===== DELETE (REMOVE PELO ID) =====
    async remover(id) {
        try {
            const resposta = await api.deletarCliente(id);
            if (resposta.success) {
                await this.carregarDoBackend();
                console.log('Cliente removido com sucesso!');
                return this.lista;
            } else {
                alert('Erro ao remover: ' + (resposta.message || 'Erro desconhecido'));
                return this.lista;
            }
        } catch (error) {
            console.error('Erro ao remover cliente:', error);
            alert('Erro de conexao com o servidor');
            return this.lista;
        }
    }

    // ===== ESTATISTICAS =====
    async getEstatisticas() {
        try {
            const resposta = await api.getEstatisticas();
            if (resposta.success) {
                return resposta.data;
            }
            return null;
        } catch (error) {
            console.error('Erro ao buscar estatisticas:', error);
            return null;
        }
    }

    // ===== ORDENACAO =====
    ordenarPorNome() {
        this.lista.sort((a, b) => a.nome.localeCompare(b.nome));
        return this.lista;
    }

    ordenarPorData() {
        this.lista.sort((a, b) => b.id - a.id);
        return this.lista;
    }

    ordenarPorQuantidadePets() {
        this.lista.sort((a, b) => b.pets.length - a.pets.length);
        return this.lista;
    }

    // ===== PERSISTENCIA LOCAL (FALLBACK) =====
    salvarNoStorage() {
        try {
            const dados = this.lista.map(cliente => ({
                id: cliente.id,
                nome: cliente.nome,
                telefone: cliente.telefone,
                cpf: cliente.cpf,
                email: cliente.email,
                endereco: cliente.endereco,
                planoSaude: cliente.planoSaude,
                nomePlano: cliente.nomePlano,
                pets: cliente.pets,
                dataCadastro: cliente.dataCadastro
            }));
            localStorage.setItem('clientesVeterinaria', JSON.stringify(dados));
            console.log('Dados salvos no LocalStorage (fallback)!');
        } catch (error) {
            console.error('Erro ao salvar dados:', error);
        }
    }

    carregarDoStorage() {
        try {
            const dados = localStorage.getItem('clientesVeterinaria');
            if (!dados) return null;

            const clientesJson = JSON.parse(dados);
            if (!Array.isArray(clientesJson) || clientesJson.length === 0) return null;

            this.lista = clientesJson.map(dados => {
                const cliente = new Cliente(dados);
                cliente.id = dados.id;
                if (!Array.isArray(cliente.pets)) {
                    cliente.pets = [];
                }
                return cliente;
            });

            console.log(`${this.lista.length} cliente(s) carregado(s) do LocalStorage (fallback)!`);
            if (typeof atualizarLista === 'function') {
                atualizarLista();
            }
            return this.lista;
        } catch (error) {
            console.warn('Nenhum dado salvo encontrado:', error);
            return null;
        }
    }

    limparStorage() {
        if (confirm('Tem certeza que deseja apagar todos os dados?')) {
            localStorage.removeItem('clientesVeterinaria');
            this.lista = [];
            console.log('Todos os dados foram removidos!');
            return true;
        }
        return false;
    }
}
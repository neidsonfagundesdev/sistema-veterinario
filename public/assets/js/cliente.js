// CLASSE CLIENTE - molde para criar clientes

class Cliente {
    constructor(dados) {
        // Dados do tutor
        this.nome = dados.nome || '';
        this.telefone = dados.telefone || '';
        this.cpf = dados.cpf || '';
        this.email = dados.email || '';
        this.endereco = dados.endereco || '';
        
        // Plano de saúde
        this.planoSaude = dados.planoSaude || false;
        this.nomePlano = dados.planoSaude ? (dados.nomePlano || '') : '';

        // Array de pets (permite a inclusão de mais de um animal ao mesmo tutor)
        this.pets = dados.pets || []; // Cada pet será um objeto

        this.id = Date.now();
        this.dataCadastro = new Date().toLocaleDateString('pt-BR');        
    }

    // Método para adicionar um novo pet ao tutor
    adicionarPet(petDados) {
        const novoPet = {
            id: Date.now() + Math.random(), //id único para o pet
            nome: petDados.nome || '',
            especie: petDados.especie || '',
            idade: petDados.idade || '',
            idadeUnidade: petDados.idadeUnidade || 'meses',  // ← NOVO
            corPelagem: petDados.corPelagem || '',
            raca: petDados.raca || '',
            dataCadastro: new Date().toLocaleDateString('pt-BR')
        };
        this.pets.push(novoPet);
        return novoPet; 
    }

    // Método para remover um pet pelo ID
    removerPet(petId) {
        this.pets = this.pets.filter(pet => pet.id !== petId);
    }

    // Método para buscar um pet pelo ID
    buscarPet(petId) {
        return this.pets.find(pet => pet.id === petId);
    }

    // Método para listar todos os pets
    listarPets() {
        return this.pets;
    }

    // Método para contar quantos pets
    quantidadePets() {
        return this.pets.length;
    }

    // ===== NOVO MÉTODO: Formatar idade para exibição =====
    formatarIdade(pet) {
        if (!pet.idade || pet.idade === '') {
            return '';
        }

        const valor = parseInt(pet.idade);
        const unidade = pet.idadeUnidade || 'meses';
        
        const unidades = {
            'dias': valor === 1 ? 'dia' : 'dias',
            'meses': valor === 1 ? 'mês' : 'meses',
            'anos': valor === 1 ? 'ano' : 'anos'
        };

        const texto = unidades[unidade] || unidade;
        return `${valor} ${texto}`;
    }
}
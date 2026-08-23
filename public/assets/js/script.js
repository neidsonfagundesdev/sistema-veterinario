// CODIGO PRINCIPAL - VERSAO COM API

const sistema = new GerenciadorClientes();
const formManager = new FormManager();

// ===== 1. PEGAR ELEMENTOS DO HTML =====
const formulario = document.getElementById('formCliente');
const listaUl = document.getElementById('lista');
const buscarInput = document.getElementById('buscar');
const btnAdicionarPet = document.getElementById('btnAdicionarPet');
const btnSalvarPet = document.getElementById('btnSalvarPet');
const btnCancelarPet = document.getElementById('btnCancelarPet');
const petsAdicionadosDiv = document.getElementById('petsAdicionados');
const contador = document.getElementById('contador');

// Campos do formulario
const campos = {
    nome: document.getElementById('nome'),
    telefone: document.getElementById('telefone'),
    cpf: document.getElementById('cpf'),
    email: document.getElementById('email'),
    endereco: document.getElementById('endereco'),
    planoSaude: document.getElementById('planoSaude'),
    planoNome: document.getElementById('planoNome'),
    petNome: document.getElementById('petNome'),
    petEspecie: document.getElementById('petEspecie'),
    petIdade: document.getElementById('petIdade'),
    petIdadeUnidade: document.getElementById('petIdadeUnidade'),
    petCor: document.getElementById('petCor'),
    petRaca: document.getElementById('petRaca')
};

// ===== 2. ESTADO DO FORMULARIO =====
let petsTemporarios = [];
let isEditandoPet = false;
let petIdEditando = null;

// ===== 3. EVENTO PARA MOSTRAR/ESCONDER PLANO DE SAUDE =====
if (campos.planoSaude) {
    campos.planoSaude.addEventListener('change', function() {
        const ativo = this.value === 'true';
        const container = document.getElementById('planoNomeContainer');
        if (container) {
            container.style.display = ativo ? 'block' : 'none';
        }
        if (!ativo && campos.planoNome) {
            campos.planoNome.value = '';
        }
    });
}

// ===== 4. MASCARA PARA CPF =====
if (campos.cpf) {
    campos.cpf.addEventListener('input', function() {
        formManager.formatarCPF(this);
    });
}

// ===== 5. GERENCIAMENTO DE PETS =====

// Botao Adicionar Pet
if (btnAdicionarPet) {
    btnAdicionarPet.addEventListener('click', function() {
        const container = document.getElementById('petFormContainer');
        if (container) {
            container.style.display = 'block';
        }
        this.style.display = 'none';
        limparFormularioPet();
    });
}

// Botao Cancelar Pet
if (btnCancelarPet) {
    btnCancelarPet.addEventListener('click', function() {
        const container = document.getElementById('petFormContainer');
        if (container) {
            container.style.display = 'none';
        }
        const btn = document.getElementById('btnAdicionarPet');
        if (btn) {
            btn.style.display = 'inline-block';
        }
        limparFormularioPet();
    });
}

// Botao Salvar Pet
if (btnSalvarPet) {
    btnSalvarPet.addEventListener('click', function() {
        const dadosPet = coletarDadosPet();
        
        if (!validarPet(dadosPet)) {
            return;
        }

        if (isEditandoPet) {
            // Atualiza pet existente
            const pet = petsTemporarios.find(p => p.id === petIdEditando);
            if (pet) {
                pet.nome = dadosPet.nome;
                pet.especie = dadosPet.especie;
                pet.idade = dadosPet.idade || 'Nao informada';
                pet.idadeUnidade = dadosPet.idadeUnidade || 'meses';
                pet.corPelagem = dadosPet.corPelagem || 'Nao informada';
                pet.raca = dadosPet.raca || 'Nao informada';
                mostrarMensagem('Pet atualizado com sucesso!', 'sucesso');
            }
            isEditandoPet = false;
            petIdEditando = null;
            btnSalvarPet.textContent = 'Salvar Pet';
        } else {
            // Verifica se ja existe pet com mesmo nome
            if (petsTemporarios.some(p => p.nome.toLowerCase() === dadosPet.nome.toLowerCase())) {
                mostrarMensagem('Ja existe um pet com este nome na lista!', 'erro');
                return;
            }

            // Adiciona novo pet
            const novoPet = {
                id: Date.now() + Math.random() * 1000,
                nome: dadosPet.nome,
                especie: dadosPet.especie,
                idade: dadosPet.idade || 'Nao informada',
                idadeUnidade: dadosPet.idadeUnidade || 'meses',
                corPelagem: dadosPet.corPelagem || 'Nao informada',
                raca: dadosPet.raca || 'Nao informada',
                dataCadastro: new Date().toLocaleDateString('pt-BR')
            };
            petsTemporarios.push(novoPet);
            mostrarMensagem(`Pet "${novoPet.nome}" adicionado!`, 'sucesso');
        }
        
        limparFormularioPet();
        const container = document.getElementById('petFormContainer');
        if (container) {
            container.style.display = 'none';
        }
        const btn = document.getElementById('btnAdicionarPet');
        if (btn) {
            btn.style.display = 'inline-block';
        }
        atualizarListaPetsTemporarios();
    });
}

// Funcao para coletar dados do pet
function coletarDadosPet() {
    return {
        nome: campos.petNome ? campos.petNome.value.trim() : '',
        especie: campos.petEspecie ? campos.petEspecie.value : '',
        idade: campos.petIdade ? campos.petIdade.value.trim() : '',
        idadeUnidade: campos.petIdadeUnidade ? campos.petIdadeUnidade.value : 'meses',
        corPelagem: campos.petCor ? campos.petCor.value.trim() : '',
        raca: campos.petRaca ? campos.petRaca.value.trim() : ''
    };
}

// Funcao para validar dados do pet
function validarPet(dados) {
    if (!dados.nome) {
        mostrarMensagem('O nome do pet e obrigatorio!', 'erro');
        return false;
    }
    if (!dados.especie) {
        mostrarMensagem('Selecione a especie do pet!', 'erro');
        return false;
    }
    
    if (dados.idade !== '') {
        const idadeNum = parseInt(dados.idade);
        if (isNaN(idadeNum) || idadeNum < 0) {
            mostrarMensagem('A idade deve ser um numero positivo!', 'erro');
            return false;
        }
        
        if (dados.idadeUnidade === 'dias' && idadeNum > 3650) {
            mostrarMensagem('Muitos dias! Considere usar meses ou anos.', 'info');
            return false;
        }
        if (dados.idadeUnidade === 'meses' && idadeNum > 120) {
            mostrarMensagem('Muitos meses! Considere usar anos.', 'info');
            return false;
        }
        if (dados.idadeUnidade === 'anos' && idadeNum > 50) {
            mostrarMensagem('Idade muito alta para um pet!', 'erro');
            return false;
        }
    }
    
    return true;
}

// Funcao para limpar formulario de pet
function limparFormularioPet() {
    if (campos.petNome) campos.petNome.value = '';
    if (campos.petEspecie) campos.petEspecie.value = '';
    if (campos.petIdade) campos.petIdade.value = '';
    if (campos.petIdadeUnidade) campos.petIdadeUnidade.value = 'meses';
    if (campos.petCor) campos.petCor.value = '';
    if (campos.petRaca) campos.petRaca.value = '';
    isEditandoPet = false;
    petIdEditando = null;
    if (btnSalvarPet) btnSalvarPet.textContent = 'Salvar Pet';
}

// Funcao para editar pet temporario
function editarPetTemporario(petId) {
    const pet = petsTemporarios.find(p => p.id === petId);
    if (!pet) return;
    
    if (campos.petNome) campos.petNome.value = pet.nome;
    if (campos.petEspecie) campos.petEspecie.value = pet.especie;
    if (campos.petIdade) campos.petIdade.value = pet.idade !== 'Nao informada' ? pet.idade : '';
    if (campos.petIdadeUnidade) campos.petIdadeUnidade.value = pet.idadeUnidade || 'meses';
    if (campos.petCor) campos.petCor.value = pet.corPelagem !== 'Nao informada' ? pet.corPelagem : '';
    if (campos.petRaca) campos.petRaca.value = pet.raca !== 'Nao informada' ? pet.raca : '';
    
    isEditandoPet = true;
    petIdEditando = petId;
    if (btnSalvarPet) btnSalvarPet.textContent = 'Atualizar Pet';
    
    const container = document.getElementById('petFormContainer');
    if (container) {
        container.style.display = 'block';
    }
    const btn = document.getElementById('btnAdicionarPet');
    if (btn) {
        btn.style.display = 'none';
    }
    
    if (container) {
        container.scrollIntoView({ behavior: 'smooth' });
    }
}

// Funcao para remover pet temporario
function removerPetTemporario(petId) {
    if (!confirm('Deseja remover este pet da lista?')) return;
    
    const petRemovido = petsTemporarios.find(p => p.id === petId);
    petsTemporarios = petsTemporarios.filter(p => p.id !== petId);
    atualizarListaPetsTemporarios();
    if (petRemovido) {
        mostrarMensagem(`Pet "${petRemovido.nome}" removido!`, 'info');
    }
}

// Funcao para atualizar lista de pets temporarios
function atualizarListaPetsTemporarios() {
    if (!petsAdicionadosDiv) return;
    
    if (petsTemporarios.length === 0) {
        petsAdicionadosDiv.innerHTML = `
            <p style="color: #718096; font-size: 0.9rem; text-align: center;">
                Nenhum pet adicionado ainda.
            </p>
        `;
        return;
    }

    let html = `
        <div style="margin-bottom: 10px;">
            <strong>Pets adicionados (${petsTemporarios.length}):</strong>
        </div>
        <ul style="list-style: none; padding: 0;">
    `;

    petsTemporarios.forEach(pet => {
        let idadeTexto = '';
        if (pet.idade && pet.idade !== '' && pet.idade !== 'Nao informada') {
            const valor = parseInt(pet.idade);
            const unidade = pet.idadeUnidade || 'meses';
            const unidades = {
                'dias': valor === 1 ? 'dia' : 'dias',
                'meses': valor === 1 ? 'mes' : 'meses',
                'anos': valor === 1 ? 'ano' : 'anos'
            };
            idadeTexto = `| ${valor} ${unidades[unidade]}`;
        }

        html += `
            <li class="pet-temporario-item" style="
                background: #f7fafc;
                padding: 10px 15px;
                margin: 5px 0;
                border-radius: 8px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-left: 4px solid #667eea;
            ">
                <div>
                    <span style="font-weight: 600;">${pet.nome}</span>
                    <span style="color: #718096; font-size: 0.9rem; margin-left: 10px;">
                        ${pet.especie}
                        ${idadeTexto}
                        ${pet.raca && pet.raca !== 'Nao informada' ? `| ${pet.raca}` : ''}
                    </span>
                </div>
                <div style="display: flex; gap: 5px;">
                    <button onclick="editarPetTemporario(${pet.id})" style="
                        background: #bee3f8;
                        border: none;
                        padding: 5px 10px;
                        border-radius: 5px;
                        cursor: pointer;
                    ">
                        Editar
                    </button>
                    <button onclick="removerPetTemporario(${pet.id})" style="
                        background: #fed7d7;
                        border: none;
                        padding: 5px 10px;
                        border-radius: 5px;
                        cursor: pointer;
                    ">
                        Remover
                    </button>
                </div>
            </li>
        `;
    });

    html += '</ul>';
    petsAdicionadosDiv.innerHTML = html;
}

// ===== 6. FUNCAO PARA ATUALIZAR LISTA PRINCIPAL =====
async function atualizarLista(filtro = '') {
    let clientes = sistema.listarTodos();
    
    if (filtro.trim() !== '') {
        clientes = await sistema.buscarPorTermo(filtro);
    }
    
    if (!listaUl) return;
    listaUl.innerHTML = '';
    
    if (contador) {
        const totalPets = clientes.reduce((total, c) => total + c.pets.length, 0);
        contador.textContent = `Total: ${clientes.length} cliente(s) | Pets: ${totalPets}`;
    }
    
    if (clientes.length === 0) {
        listaUl.innerHTML = '<li class="mensagem-vazia" style="text-align: center; color: #a0aec0; padding: 20px;">Nenhum cliente cadastrado ainda.</li>';
        return;
    }
    
    clientes.forEach(cliente => {
        const li = document.createElement('li');
        li.className = 'cliente-item';
        li.style.cssText = 'padding: 15px; margin: 10px 0; background: #fff; border-radius: 10px; border: 1px solid #e2e8f0;';
        
        let petsHtml = '';
        cliente.pets.forEach(pet => {
            let idadeTexto = '';
            if (pet.idade && pet.idade !== '' && pet.idade !== 'Nao informada') {
                const valor = parseInt(pet.idade);
                const unidade = pet.idadeUnidade || 'meses';
                const unidades = {
                    'dias': valor === 1 ? 'dia' : 'dias',
                    'meses': valor === 1 ? 'mes' : 'meses',
                    'anos': valor === 1 ? 'ano' : 'anos'
                };
                idadeTexto = `| ${valor} ${unidades[unidade]}`;
            }
            
            petsHtml += `
                <div class="pet-item" style="
                    background: #edf2f7;
                    padding: 6px 12px;
                    margin: 4px 0;
                    border-radius: 6px;
                    border-left: 3px solid #667eea;
                    font-size: 0.9rem;
                ">
                    <span style="font-weight: 600;">${pet.nome}</span>
                    (${pet.especie})
                    ${idadeTexto}
                    ${pet.corPelagem && pet.corPelagem !== 'Nao informada' ? `| Cor: ${pet.corPelagem}` : ''}
                    ${pet.raca && pet.raca !== 'Nao informada' ? `| Raca: ${pet.raca}` : ''}
                </div>
            `;
        });
        
        li.innerHTML = `
            <div class="cliente-info">
                <div class="cliente-header" style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    margin-bottom: 10px;
                ">
                    <span class="cliente-nome" style="
                        font-size: 1.1rem;
                        font-weight: 700;
                        color: #2d3748;
                    ">
                        Tutor: ${cliente.nome}
                    </span>
                    <span class="cliente-badge" style="
                        padding: 4px 12px;
                        border-radius: 20px;
                        font-size: 0.8rem;
                        font-weight: 600;
                        background: ${cliente.planoSaude ? '#c6f6d5' : '#fed7d7'};
                        color: ${cliente.planoSaude ? '#22543d' : '#9b2c2c'};
                    ">
                        ${cliente.planoSaude ? 'Plano de Saude' : 'Sem Plano'}
                    </span>
                </div>
                
                <div class="cliente-detalhes" style="color: #4a5568; line-height: 1.8;">
                    <div class="detalhe-tutor" style="font-size: 0.95rem;">
                        Telefone: ${cliente.telefone}
                        ${cliente.cpf ? `| CPF: ${cliente.cpf}` : ''}
                        ${cliente.email ? `| Email: ${cliente.email}` : ''}
                        ${cliente.endereco ? `| Endereco: ${cliente.endereco}` : ''}
                        ${cliente.planoSaude && cliente.nomePlano ? `| Plano: ${cliente.nomePlano}` : ''}
                    </div>
                    
                    <div class="detalhe-pets" style="margin-top: 10px;">
                        <strong>Pets (${cliente.pets.length}):</strong>
                        ${petsHtml}
                    </div>
                    
                    <div class="cliente-footer" style="
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-top: 10px;
                        padding-top: 10px;
                        border-top: 1px solid #e2e8f0;
                    ">
                        <span class="data-cadastro" style="color: #718096; font-size: 0.85rem;">
                            ${cliente.dataCadastro || ''}
                        </span>
                        <button class="lista-remover" onclick="removerCliente(${cliente.id})" style="
                            background: #fed7d7;
                            border: none;
                            padding: 5px 15px;
                            border-radius: 8px;
                            cursor: pointer;
                            font-weight: 600;
                            color: #9b2c2c;
                            transition: background 0.2s;
                        ">
                            Remover
                        </button>
                    </div>
                </div>
            </div>
        `;
        listaUl.appendChild(li);
    });
}

// ===== 7. FUNCAO PARA REMOVER CLIENTE =====
async function removerCliente(id) {
    if (confirm('Tem certeza que deseja remover este cliente?')) {
        await sistema.remover(id);
        await atualizarLista(buscarInput ? buscarInput.value : '');
    }
}

// ===== 8. FUNCOES DE ORDENACAO =====
function ordenarPorNome() {
    sistema.ordenarPorNome();
    atualizarLista(buscarInput ? buscarInput.value : '');
}

function ordenarPorData() {
    sistema.ordenarPorData();
    atualizarLista(buscarInput ? buscarInput.value : '');
}

function ordenarPorQuantidadePets() {
    sistema.ordenarPorQuantidadePets();
    atualizarLista(buscarInput ? buscarInput.value : '');
}

// ===== 9. EVENTO DE SUBMIT =====
if (formulario) {
    formulario.addEventListener('submit', async function(evento) {
        evento.preventDefault();
        
        const nome = campos.nome ? campos.nome.value.trim() : '';
        const telefone = campos.telefone ? campos.telefone.value.trim() : '';
        
        if (!nome || !telefone) {
            mostrarMensagem('Nome do Tutor e Telefone sao obrigatorios!', 'erro');
            return;
        }
        
        if (petsTemporarios.length === 0) {
            mostrarMensagem('Adicione pelo menos um pet para o tutor!', 'erro');
            return;
        }
        
        const cpf = campos.cpf ? campos.cpf.value.replace(/\D/g, '') : '';
        if (cpf.length > 0 && !formManager.validarCPF(campos.cpf.value)) {
            mostrarMensagem('CPF invalido!', 'erro');
            return;
        }
        
        const dadosTutor = {
            nome: nome,
            telefone: telefone,
            cpf: campos.cpf ? campos.cpf.value.trim() : '',
            email: campos.email ? campos.email.value.trim() : '',
            endereco: campos.endereco ? campos.endereco.value.trim() : '',
            planoSaude: campos.planoSaude ? campos.planoSaude.value === 'true' : false,
            nomePlano: campos.planoNome ? campos.planoNome.value.trim() : '',
            pets: petsTemporarios
        };
        
        try {
            const novoCliente = new Cliente(dadosTutor);
            await sistema.adicionar(novoCliente);
            
            // Limpa formulario
            formulario.reset();
            petsTemporarios = [];
            atualizarListaPetsTemporarios();
            
            const planoContainer = document.getElementById('planoNomeContainer');
            if (planoContainer) {
                planoContainer.style.display = 'none';
            }
            
            const petContainer = document.getElementById('petFormContainer');
            if (petContainer) {
                petContainer.style.display = 'none';
            }
            
            const btn = document.getElementById('btnAdicionarPet');
            if (btn) {
                btn.style.display = 'inline-block';
            }
            
            limparFormularioPet();
            
            await atualizarLista(buscarInput ? buscarInput.value : '');
            
            const listaClientes = document.getElementById('listaClientes');
            if (listaClientes) {
                listaClientes.scrollIntoView({ behavior: 'smooth' });
            }
            
            mostrarMensagem(`Tutor ${novoCliente.nome} cadastrado com ${novoCliente.pets.length} pet(s)!`, 'sucesso');
        } catch (error) {
            mostrarMensagem('Erro ao cadastrar: ' + error.message, 'erro');
        }
    });
}

// ===== 10. EVENTO DE BUSCA =====
if (buscarInput) {
    buscarInput.addEventListener('input', function() {
        atualizarLista(this.value);
    });
}

// ===== 11. EXPORTAR FUNCOES PARA O GLOBAL =====
window.removerCliente = removerCliente;
window.removerPetTemporario = removerPetTemporario;
window.editarPetTemporario = editarPetTemporario;
window.ordenarPorNome = ordenarPorNome;
window.ordenarPorData = ordenarPorData;
window.ordenarPorQuantidadePets = ordenarPorQuantidadePets;

// ===== 12. FUNCOES DE MENSAGEM =====
function mostrarMensagem(texto, tipo = 'sucesso') {
    const container = document.getElementById('alertContainer');
    if (!container) return;
    
    const cores = {
        sucesso: { bg: '#c6f6d5', color: '#22543d' },
        erro: { bg: '#fed7d7', color: '#9b2c2c' },
        info: { bg: '#bee3f8', color: '#2a4365' }
    };
    
    const cor = cores[tipo] || cores.info;
    
    container.innerHTML = `
        <div style="
            padding: 12px 20px;
            margin-bottom: 20px;
            border-radius: 8px;
            background: ${cor.bg};
            color: ${cor.color};
            border-left: 4px solid ${cor.color};
        ">
            ${texto}
            <button onclick="this.parentElement.remove()" style="
                float: right;
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: ${cor.color};
            ">×</button>
        </div>
    `;
    
    setTimeout(() => {
        const alert = container.querySelector('div');
        if (alert) alert.remove();
    }, 5000);
}

// ===== 13. ATUALIZAR ESTATISTICAS =====
async function atualizarEstatisticas() {
    const stats = await sistema.getEstatisticas();
    const container = document.getElementById('stats-content');
    
    if (!container) return;
    
    if (!stats) {
        container.innerHTML = '<p>Erro ao carregar estatisticas</p>';
        return;
    }
    
    let especiesHtml = '';
    if (stats.distribuicaoEspecies && stats.distribuicaoEspecies.length > 0) {
        stats.distribuicaoEspecies.forEach(item => {
            especiesHtml += `<li>${item.especie}: ${item.total}</li>`;
        });
    }
    
    container.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
            <div class="stat-card" style="background: #fff; padding: 15px; border-radius: 8px; text-align: center;">
                <strong style="font-size: 1.5rem; display: block; color: #667eea;">${stats.totalClientes || 0}</strong>
                <span style="color: #718096;">Tutores</span>
            </div>
            <div class="stat-card" style="background: #fff; padding: 15px; border-radius: 8px; text-align: center;">
                <strong style="font-size: 1.5rem; display: block; color: #667eea;">${stats.totalPets || 0}</strong>
                <span style="color: #718096;">Pets</span>
            </div>
            <div class="stat-card" style="background: #fff; padding: 15px; border-radius: 8px; text-align: center;">
                <strong style="font-size: 1.5rem; display: block; color: #667eea;">${stats.clientesComPlano || 0}</strong>
                <span style="color: #718096;">Com Plano</span>
            </div>
            <div class="stat-card" style="background: #fff; padding: 15px; border-radius: 8px; text-align: center;">
                <strong style="font-size: 1.5rem; display: block; color: #667eea;">${(stats.totalClientes || 0) - (stats.clientesComPlano || 0)}</strong>
                <span style="color: #718096;">Sem Plano</span>
            </div>
        </div>
        ${especiesHtml ? `<div style="margin-top: 15px;"><strong>Especies:</strong><ul>${especiesHtml}</ul></div>` : ''}
    `;
}

// ===== 14. INICIALIZAR =====
async function init() {
    await sistema.carregarDoBackend();
    atualizarListaPetsTemporarios();
    await atualizarLista();
    await atualizarEstatisticas();
    console.log('Sistema iniciado com sucesso!');
    console.log(`Clientes carregados: ${sistema.lista.length}`);
}

// Inicia o sistema
init();
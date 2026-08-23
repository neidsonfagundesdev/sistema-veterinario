/* 
formManager.js - GERENCIADOR DE FORMULARIO DINAMICO
Ajuda a preencher o formulario corretamente
*/

class FormManager {
    constructor() {
        this.camposExtras = document.getElementById('camposExtras');
        this.planoSelect = document.getElementById('planoSaude');
        this.planoNome = document.getElementById('planoNome');
    }

    // Mostra/esconde campo dos planos de saude
    togglePlanoSaude(ativo) {
        if (this.planoNome) {
            this.planoNome.style.display = ativo ? 'block' : 'none';
            if (!ativo) {
                this.planoNome.value = '';
            }
        }
    }

    // Valida o CPF
    validarCPF(cpf) {
        cpf = cpf.replace(/[^\d]/g, '');
        if (cpf.length !== 11)
            return false;

        // Verifica se todos os digitos sao iguais
        if (/^(\d)\1+$/.test(cpf))
            return false;

        // Validacao dos digitos verificadores
        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let resto = 11 - (soma % 11);
        if (resto === 10 || resto === 11) resto = 0;
        if (resto !== parseInt(cpf.charAt(9)))
            return false;

        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpf.charAt(i)) * (11 - i);
        }

        resto = 11 - (soma % 11);
        if (resto === 10 || resto === 11) resto = 0;
        if (resto !== parseInt(cpf.charAt(10)))
            return false;

        return true;
    }

    // Formata CPF automaticamente
    formatarCPF(input) {
        let valor = input.value.replace(/\D/g, '');
        if (valor.length <= 3) {
            input.value = valor;
        } else if (valor.length <= 6) {
            input.value = valor.replace(/(\d{3})(\d{1,3})/, '$1.$2');
        } else if (valor.length <= 9) {
            input.value = valor.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
        } else {
            input.value = valor.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
        }
    }
}
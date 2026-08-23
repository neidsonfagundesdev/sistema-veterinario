# Sistema Veterinário - Petshop

Sistema web para gerenciamento de clientes (tutores) e seus pets, desenvolvido como projeto de estudo para aprimorar conhecimentos em PHP, MySQL e JavaScript puro.

## Funcionalidades

- Cadastro de Clientes: Adicione, edite e remova tutores (nome, telefone, CPF, e-mail, plano de saúde).
- Cadastro de Pets: Associe pets aos clientes, com informações como espécie, raça, idade e cor.
- Dashboard: Estatísticas básicas (quantidade de clientes e pets).
- Arquitetura Separada: Frontend (HTML/CSS/JS) e Backend (API PHP) organizados em camadas.

## Tecnologias Utilizadas

- Backend: PHP 8 (puro, sem frameworks)
- Frontend: HTML5, CSS3, JavaScript (Vanilla)
- Banco de Dados: MySQL
- Servidor Local: XAMPP (Apache + MySQL)
- Versionamento: Git e GitHub

## Como Executar o Projeto Localmente

Siga os passos abaixo para rodar o sistema no seu computador:

1. Clone o repositório:
   git clone https://github.com/neids0nfagundesdev/sistema-veterinario.git

2. Mova a pasta para o diretório do seu servidor local (ex: C:\xampp\htdocs\).

3. Importe o banco de dados:
   - Abra o phpMyAdmin ou MySQL Workbench.
   - Execute o script database.sql (que está na raiz do projeto) para criar o banco e as tabelas.

4. Configure a conexão com o banco:
   - Crie o seu próprio arquivo backend/config/config.php com as credenciais do seu banco:
   
     <?php
     define('DB_HOST', 'localhost');
     define('DB_NAME', 'clinica_veterinaria');
     define('DB_USER', 'root');
     define('DB_PASS', '');
     ?>

5. Acesse o sistema:
   - Abra o navegador e vá para: http://localhost/petshop/public/index.html

## Estrutura do Projeto

petshop/
├── backend/
│   ├── api/             # Endpoints da API (clientes, estatísticas)
│   ├── config/          # Configurações do sistema (ex: conexão com DB)
│   ├── Database/        # Classe de conexão com o banco
│   └── Models/          # Representação das tabelas (Cliente, Pet)
├── public/              # Frontend (acesso público)
│   ├── assets/
│   │   ├── css/         # Estilos
│   │   └── js/          # Lógica do frontend (requisições AJAX)
│   └── index.html       # Página principal
├── .gitignore           # Arquivos ignorados pelo Git
└── database.sql         # Script para criar o banco de dados

## Observações de Segurança

- O arquivo backend/config/config.php nao esta versionado (esta no .gitignore) para proteger suas credenciais.
- Para testes, utilize apenas dados ficticios no banco.

## Proximos Passos (Em desenvolvimento)

- Implementação de sistema de login seguro com sessões.
- Validação mais robusta de dados no backend (Prepared Statements).
- Melhorias na interface responsiva.
- Modificar o campo de idade (deixar idade fixa/porcausa do banco de dados) do pet para com uma lógica que calcule a idade ao longo dos anos.

## Autor

Neidson Fagundes
GitHub: https://github.com/neids0nfagundesdev

Neids0n Fagundes
GitHub: https://github.com/neids0nfagundesdev

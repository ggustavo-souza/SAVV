# SAVV - Sistema de Áreas Verdes de Votorantim

Este repositório é referente ao projeto SAVV, uma iniciativa partida dos alunos Carlos, Gustavo, Igor e Maycon da Fatec Votorantim, de um sistema projetado para atender uma necessidade tanto da população quanto da prefeitura da cidade de Votorantim.

<img width="1359" height="688" alt="screenshot_20261105_163420-region" src="https://github.com/user-attachments/assets/9b964a68-0b3e-480e-a274-11bf5705642b" />

## Conteúdo do Repositório

- **Arquivos fonte do projeto**: As pastas (/app, /services, /types, /components, /lib, /public) são referentes ao código fonte do projeto, escrito em Next.js

- **Documentação do projeto**: O arquivo `2026.2_Projeto Interdisciplinar - ES2 - rev (1).docx` é referente à documentação do projeto completa, contendo todo o planejamento do projeto junto com diagramas e capturas de tela demonstrando o projeto.

- **Arquivo fonte do Banco de Dados**: O arquivo `savvBD.sql` é referente ao banco de dados do projeto. 

## Atenção!

O projeto **necessita de um banco de dados conectado para funcionar corretamente**, devido às funcionalidades de back-end já implementadas a fim de já analisar o que estaria correto e o que necessitaria de mudanças.

### -**PORÉM** 

Foi implementado o funcionamento com dados fictícios em memória, para visualização e avaliação do projeto sem a necessidade de configurar ambiente.

## Como rodar o projeto? 

Devido a arquitetura Next.js, os passos são simples e serão listados a seguir:

1. Primeiro, deve se clonar o projeto dentro do seu dispositivo, na pasta desejada:
```
git clone "https://github.com/ggustavo-souza/SAVV.git
```
2. Após a clonagem do projeto, você deve abrir um prompt de comando (terminal), adentrar a pasta clonada, e executar o comando de **Instalação de Dependências**.
```
npm install
```
3. Crie um arquivo .env, e adicione a linha a seguir:
```
JWT_SECRET='NAISOdAOIsdoiasjdoJASONDOIAJ09f38905AAHSDoiH'
```
4. Com as dependências instaladas, resta apenas rodar o servidor da aplicação:
```
npm run dev
```

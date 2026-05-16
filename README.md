# Aplicação de Tarefas

Aplicação React para gerenciar tarefas (to-do list) utilizando rotas, estado, efeito e contexto.

## Funcionalidades

- Adicionar tarefas
- Visualizar lista de tarefas
- Editar tarefas existentes
- Excluir tarefas
- Persistência com `localStorage`

## Tecnologias

- React 18
- React Router DOM v6
- Context API
- Hooks: `useState`, `useEffect`, `useContext`
- localStorage

## Como Executar

```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm start
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura do Projeto

```
src/
├── context/
│   └── TaskContext.js
├── pages/
│   ├── Home.js
│   └── AddTask.js
├── components/
│   └── TaskItem.js
├── App.js
└── index.js
```

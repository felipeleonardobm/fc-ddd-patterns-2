# DDD Patterns — OrderRepository

Desafio do curso Full Cycle sobre persistência de pedidos com TypeScript,
Sequelize e SQLite. O projeto usa a estrutura do repositório base do curso.

## Instalação e testes

Com Node.js e npm instalados, execute na raiz do projeto:

```sh
npm ci
npm test
```

O comando verifica os tipos com TypeScript e roda a suíte do Jest. Os testes do
repositório usam SQLite em memória e dispensam a configuração de um banco externo.

## Repositório de pedidos

O `OrderRepository` implementa `create`, `update`, `find` e `findAll`.
A criação e a atualização persistem o pedido e seus itens em uma transação.
As consultas reconstroem as entidades de domínio com os itens de cada pedido.

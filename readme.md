# Frontend para Cadastro de Clientes

Este projeto implementa uma interface web simples para gerenciamento de clientes, utilizando React, TypeScript e Vite. A aplicação permite listar, buscar, cadastrar, editar e excluir clientes por meio de uma interface leve, organizada e conectada a um backend externo. O objetivo principal do projeto é demonstrar a construção de um frontend com separação de responsabilidades, consumo de API e organização visual utilizando CSS puro.

A aplicação foi desenvolvida para consumir uma API REST de clientes. No exemplo utilizado, o backend está disponível em `http://localhost:3000/clientes` e armazena os dados em um arquivo JSON. Entretanto, a estrutura do frontend permite substituir facilmente esse backend local por uma API real, desde que as rotas e o formato dos dados sejam compatíveis com o serviço esperado pela aplicação.

A interface apresenta uma tela principal com o título do sistema, uma barra de busca, uma lista de clientes cadastrados e um botão para adicionar novos clientes. Cada cliente exibido na lista possui informações básicas, como nome, e-mail e telefone, além de botões para edição e exclusão. A busca funciona como um filtro local, permitindo localizar clientes por nome, e-mail ou telefone sem realizar uma nova requisição ao backend a cada digitação.

O cadastro e a edição de clientes são realizados por meio de um modal. Esse modal bloqueia visualmente a tela principal enquanto está aberto, evitando que o usuário interaja com a lista de clientes durante o preenchimento do formulário. Ao clicar em salvar, os dados são enviados para o backend. Ao clicar em cancelar, o modal é fechado e o usuário retorna à tela principal sem realizar alterações.

O projeto utiliza `react-icons` para exibir ícones nos botões de ação, como adicionar, editar, excluir, salvar e fechar. Essa escolha evita o uso de imagens externas e mantém a interface mais leve e consistente. Os ícones são usados apenas como apoio visual, sem substituir os textos e ações principais da interface.

A organização do código segue uma divisão por responsabilidade. Os tipos TypeScript ficam no diretório `types`, os serviços de comunicação com o backend ficam no diretório `services`, os componentes visuais ficam no diretório `components` e os estilos globais ficam no diretório `styles`. Essa separação torna o projeto mais fácil de manter, testar e evoluir.

O arquivo `clienteService.ts` concentra as chamadas HTTP feitas ao backend. Com isso, os componentes React não precisam conhecer os detalhes das requisições, como URL, método HTTP, cabeçalhos ou tratamento básico de resposta. Essa camada de serviço facilita a troca futura do backend, pois a maior parte das alterações ficaria concentrada nesse único arquivo.

A estilização foi feita com CSS puro, sem bibliotecas visuais externas. Para evitar repetição desnecessária de código CSS, o projeto utiliza arquivos globais para variáveis, reset e classes utilitárias. Cores, bordas, sombras, espaçamentos, botões, campos de formulário, mensagens e superfícies visuais são padronizados em arquivos reutilizáveis. Os arquivos CSS dos componentes ficam responsáveis apenas pelas características específicas de cada componente.

A estrutura visual foi pensada para ser clara e leve. O projeto utiliza cores claras, fundo suave, cartões brancos, bordas discretas e sombras leves. Essa escolha melhora a legibilidade e facilita o uso em contexto didático, principalmente para demonstrar a relação entre componentes, serviços e estilos reutilizáveis.

## Tecnologias utilizadas

O projeto utiliza React para construção da interface, TypeScript para tipagem estática, Vite como ferramenta de criação e execução do ambiente de desenvolvimento, CSS puro para estilização e `react-icons` para os ícones da interface.

## Instalação do projeto

Para criar o projeto, utilize o seguinte comando:

```bash
npm create vite@latest frontend-clientes -- --template react-ts
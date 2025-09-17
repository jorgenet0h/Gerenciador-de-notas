Sistema de Gerenciamento de Alunos

Este projeto é um sistema simples de gerenciamento de alunos que permite registrar informações como matrícula, nome, idade e notas, além de realizar algumas operações básicas, como:

Adicionar alunos

Buscar alunos

Exibir o resumo da turma

Excluir alunos

Funcionalidades

Adicionar Aluno: Adiciona um aluno ao sistema com matrícula, nome, idade e 3 notas.

Remover Aluno: Remove um aluno pelo nome.

Buscar Aluno: Busca um aluno pelo nome e mostra suas informações.

Resumo da Turma: Exibe a média geral da turma e o aluno com a maior média.

Listar Todos os Alunos: Exibe todos os alunos cadastrados com matrícula, nome e idade.

Estado do Aluno: Classifica os alunos em aprovados, reprovados ou em recuperação, com base nas médias.

Menu Interativo: O sistema oferece um menu no terminal para que o usuário escolha o que fazer.

Como Funciona

O sistema roda no terminal, e você interage com ele por meio de um menu interativo que oferece as opções mencionadas. Para cada ação, o programa pede as informações necessárias (como nome, idade e notas) e realiza a tarefa solicitada.

Exemplos de Ações

Adicionar Aluno: Você vai inserir a matrícula, nome, idade e as 3 notas do aluno.

Buscar Aluno: Você informa o nome do aluno, e o sistema mostra as informações dele.

Mostrar Resumo da Turma: O sistema calcula a média geral da turma e também mostra o aluno com a maior média.

Como o Código Está Organizado

O código é composto por funções que fazem coisas como validar os dados dos alunos, calcular médias e exibir informações de forma interativa. A principal interação acontece através do terminal, onde você escolhe as opções que quer executar.

Funções Principais

Validação de Dados: O sistema garante que os dados inseridos (como notas e idade) sejam válidos, para que tudo seja registrado corretamente.

Exibição de Relatórios: O sistema pode mostrar o estado da turma, listar alunos ou mostrar quem está aprovado, em recuperação ou reprovado.

Como Rodar o Sistema

Para rodar o sistema, basta ter o Node.js instalado na sua máquina e executar o seguinte comando no terminal:

node app.js


O menu será exibido e você poderá escolher as opções que deseja, como adicionar, buscar ou remover alunos.

Como Contribuir

Se você quiser melhorar o sistema, fique à vontade para fazer contribuições! Siga os passos abaixo:

Fork o repositório.

Crie uma branch para sua funcionalidade.

Faça suas modificações e envie um pull request.

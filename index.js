const readline = require("readline");

let notas = [];

// Função para validar as notas (deve ser um número entre 0 e 10)
function validarNota(nota) {
    const notaFloat = parseFloat(nota);
    if (isNaN(notaFloat)) {
        return "Por favor, insira um número válido para a nota.";
    }
    if (notaFloat < 0 || notaFloat > 10) {
        return "A nota deve ser um número entre 0 e 10.";
    }
    return null;
}

// Função para validar a entrada da idade (só pode número positivo, até 150)
function validarIdade(idade) {
    const idadeFloat = parseFloat(idade);
    if (isNaN(idadeFloat)) {
        return "A idade deve ser um número válido (não pode conter letras).";
    }
    if (idadeFloat <= 0 || idadeFloat !== idadeFloat) { // Verifica se é um número positivo
        return "A idade deve ser um número positivo.";
    }
    if (idadeFloat > 150) {
        return "A idade deve ser um número realista (máximo 150 anos).";
    }
    return null;
}

// Função para validar o nome do aluno (não pode conter números)
function validarNome(nome) {
    if (!nome.trim()) {
        return "O nome não pode estar vazio.";
    }
    if (/\d/.test(nome)) {
        return "O nome não pode conter números.";
    }
    return null;
}

// Função para adicionar aluno
async function adicionarAluno(matricula, nome, idade, nota1, nota2, nota3) {
    // Verificar se a matrícula já está cadastrada
    const alunoExistente = notas.find(aluno => aluno.matricula === matricula);
    if (alunoExistente) {
        console.log(`Já existe um aluno com a matrícula ${matricula}. Aluno não pode ser adicionado novamente.\n`);
        return;
    }

    // Validação do nome
    const erroNome = validarNome(nome);
    if (erroNome) {
        console.log(erroNome);
        return;
    }

    // Validação das notas
    const erroNota1 = validarNota(nota1);
    const erroNota2 = validarNota(nota2);
    const erroNota3 = validarNota(nota3);

    if (erroNota1 || erroNota2 || erroNota3) {
        console.log(erroNota1 || erroNota2 || erroNota3);
        return;
    }

    // Validação da idade
    const erroIdade = validarIdade(idade);
    if (erroIdade) {
        console.log(erroIdade);
        return;
    }

    const media = (parseFloat(nota1) + parseFloat(nota2) + parseFloat(nota3)) / 3;
    const aluno = { matricula, nome, idade, nota1: parseFloat(nota1), nota2: parseFloat(nota2), nota3: parseFloat(nota3), media };
    notas.push(aluno);
    console.log(`Aluno(a) "${nome}" adicionado(a) com sucesso!\n`);
}

//Função para fazer o resumo da turma (Média geral e a alunos com a maior nota)
function mostrarResumoTurma() {
    if (notas.length === 0) {
        console.log("Nenhum aluno cadastrado!\n");
        return;
    }

    // Média geral da turma
    const somaMedias = notas.reduce((acc, aluno) => acc + aluno.media, 0);
    const mediaGeral = somaMedias / notas.length;

    // Aluno com maior média
    const alunoTop = notas.reduce((melhor, atual) => {
        return (atual.media > melhor.media) ? atual : melhor;
    });

    console.log(`\nResumo da Turma:`);
    console.log(`Média geral da turma: ${mediaGeral.toFixed(2)}`);
    console.log(`Aluno com maior média: ${alunoTop.nome} (Média: ${alunoTop.media.toFixed(2)})\n`);
}

// Função para buscar aluno por nome (case insensitive)
function encontrarAlunosPorNome(nomeDesejado) {
    const alunosEncontrados = notas.filter(aluno => aluno.nome.toLowerCase() === nomeDesejado.toLowerCase());

    if (alunosEncontrados.length > 0) {
        console.log(`Informações do(a) Aluno(a): ${nomeDesejado}:`);
        alunosEncontrados.forEach(aluno => {
            console.log(`Nome: ${aluno.nome} | Idade: ${aluno.idade} | Primeira nota: [${aluno.nota1}] | Segunda nota: [${aluno.nota2}] | Terceira nota: [${aluno.nota3}] | Média: [${aluno.media.toFixed(2)}]\n`);
        });
    } else {
        console.log(`${nomeDesejado} não foi encontrado(a) nessa lista!`);
    }
    console.log();
}

// Função para deletar aluno por nome
function deletarAlunoPorNome(nome) {
    const index = notas.findIndex(aluno => aluno.nome.toLowerCase() === nome.toLowerCase());
    if (index !== -1) {
        const removido = notas.splice(index, 1);
        console.log(`Aluno(a) "${removido[0].nome}" removido com sucesso!\n`);
    } else {
        console.log(`Aluno(a) "${nome}" não encontrado.\n`);
    }
}

// Função para mostrar estado do aluno (aprovado, reprovado, recuperação)
function mostrarEstadoAluno() {
    const alunoAprovado = notas.filter(aluno => aluno.media >= 7);
    const alunoReprovado = notas.filter(aluno => aluno.media < 5);
    const alunoRecuperacao = notas.filter(aluno => aluno.media >= 5 && aluno.media < 7);

    console.log(`\nAlunos aprovados:\n`);
    alunoAprovado.forEach(aluno => {
        console.log(`Nome: ${aluno.nome} | Idade: ${aluno.idade} | Média: [${aluno.media.toFixed(2)}]`);
    });

    console.log(`\nAlunos reprovados:\n`);
    alunoReprovado.forEach(aluno => {
        console.log(`Nome: ${aluno.nome} | Idade: ${aluno.idade} | Média: [${aluno.media.toFixed(2)}]`);
    });

    console.log(`\nAlunos em recuperação:\n`);
    alunoRecuperacao.forEach(aluno => {
        console.log(`Nome: ${aluno.nome} | Idade: ${aluno.idade} | Média: [${aluno.media.toFixed(2)}]`);
    });
}

// Função para listar todos os alunos
function listarTodosOsAlunos() {
    if (notas.length === 0) {
        console.log("Não tem alunos cadastrados.\n");
    } else {
        console.log("\nLista dos alunos:\n");
        console.table(notas.map(aluno => ({
            Matrícula: aluno.matricula,
            Nome: aluno.nome,
            Idade: aluno.idade,
        })));
    }
}

// === Readline para interface ===
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função para garantir que o nome não seja vazio
async function pedirNomeAluno() {
    const nome = await new Promise(resolve => {
        rl.question("Digite o nome do Aluno: ", resolve);
    });
    const erroNome = validarNome(nome);
    if (erroNome) {
        console.log(erroNome);
        return pedirNomeAluno();
    }
    return nome;
}

// Função para garantir que a idade seja válida
async function pedirIdadeAluno() {
    const idade = await new Promise(resolve => {
        rl.question("Digite a idade do Aluno: ", resolve);
    });
    const erroIdade = validarIdade(idade);
    if (erroIdade) {
        console.log(erroIdade);
        return pedirIdadeAluno();
    }
    return idade;
}

// Função para garantir que as notas sejam válidas
async function pedirNotaAluno(pos) {
    const nota = await new Promise(resolve => {
        rl.question(`Digite a ${pos} nota do Aluno: `, resolve);
    });
    const erroNota = validarNota(nota);
    if (erroNota) {
        console.log(erroNota);
        return pedirNotaAluno(pos);
    }
    return nota;
}

// === Menuzinho ===
async function mostrarMenu() {
    console.log("========== MENU NOTAS ==========");
    console.log("1 - Adicionar Aluno");
    console.log("2 - Remover Aluno");
    console.log("3 - Buscar Aluno por nome");
    console.log("4 - Mostrar resumo da turma");
    console.log("5 - Listar todos os Alunos");
    console.log("6 - Mostrar o estado do Aluno");
    console.log("0 - Sair");
    console.log("=====================================");
    
    const opcao = await new Promise(resolve => {
        rl.question("Escolha uma opção: ", resolve);
    });

    switch (opcao) {
        case "1":
            const matricula = await new Promise(resolve => {
                rl.question("Digite a matrícula do Aluno: ", resolve);
            });
            const nome = await pedirNomeAluno();
            const idade = await pedirIdadeAluno();
            const nota1 = await pedirNotaAluno("primeira");
            const nota2 = await pedirNotaAluno("segunda");
            const nota3 = await pedirNotaAluno("terceira");
            await adicionarAluno(parseInt(matricula), nome, parseInt(idade), nota1, nota2, nota3);
            mostrarMenu();
            break;
        case "2":
            const nomeRemover = await new Promise(resolve => {
                rl.question("Digite o nome do aluno para remover da tabela: ", resolve);
            });
            deletarAlunoPorNome(nomeRemover);
            mostrarMenu();
            break;
        case "3":
            const nomeBuscar = await new Promise(resolve => {
                rl.question("Digite o nome do aluno: ", resolve);
            });
            encontrarAlunosPorNome(nomeBuscar);
            mostrarMenu();
            break;
        case "4":
            mostrarResumoTurma();
            mostrarMenu();
            break;
        case "5":
            listarTodosOsAlunos();
            mostrarMenu();
            break;
        case "6":
            mostrarEstadoAluno();
            mostrarMenu();
            break;
        case "0":
            console.log("Encerrando o programa...");
            rl.close();
            break;
        default:
            console.log("Opção inválida!\n");
            mostrarMenu();
            break;
    }
}

// Aqui inicia o menu
mostrarMenu();
console.log("iai");

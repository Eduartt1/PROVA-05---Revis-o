let listaTarefas = []

while (true) {
    let opcoes = prompt(
        "Escolha uma das opções:\n1 - Adicionar\n2 - Listar\n3 - Remover\n4 - Concluir\n5 - Sair"
    )

    if (opcoes === "5") {
        alert("Programa encerrado!!!")
        break
    }

    if (opcoes === "1") {
        let tarefa = prompt("Digite a tarefa:")
        listaTarefas.push(tarefa)
    }

    else if (opcoes === "2") {
        let texto = "Tarefas:\n"
        for (let i = 0; i < listaTarefas.length; i++) {
            texto += i + " - " + listaTarefas[i] + "\n"
        }
        alert(texto)
    }

    else if (opcoes === "3") {
        let indice = prompt("Digite o índice da tarefa que deseja remover:")
        listaTarefas.splice(indice, 1)
    }

    else if (opcoes === "4") {
        let indice = prompt("Digite o índice da tarefa que deseja concluir:")
        listaTarefas[indice] = "✅ " + listaTarefas[indice]
    }
}

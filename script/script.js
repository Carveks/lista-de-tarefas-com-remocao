const div = document.getElementById("caixa")
const adicionar = document.getElementById("botao-adicionar")
const limpar = document.getElementById("botao-limpar")
const lista = document.getElementById("lista")
const inputTarefas = document.getElementById("inputTarefas")
        

adicionar.addEventListener("click", () => {
    const valor = inputTarefas.value;
    if(valor === ""){
        alert("Digite algum valor!")
    } else{
        const li = document.createElement("li")
        li.innerText = valor;
        lista.appendChild(li)
        inputTarefas.value = ""

        const botaoConcluir = document.createElement("button")
        botaoConcluir.innerText = "✅"
        botaoConcluir.style.border = "none"
        botaoConcluir.style.cursor = "pointer"
        botaoConcluir.style.backgroundColor = "none"
        li.appendChild(botaoConcluir)

        const botaoExcluir = document.createElement("button")
        botaoExcluir.innerText = "🗑️"
        botaoExcluir.style.border = "none"
        botaoExcluir.style.cursor = "pointer"
        botaoExcluir.style.backgroundColor = "none"
        li.appendChild(botaoExcluir)

        botaoConcluir.addEventListener("click", () => {
            li.style.textDecoration = "line-through"
        })

        botaoExcluir.addEventListener("click", () => {
            li.remove()
        })
    }
})

limpar.addEventListener("click", () => {
        lista.innerHTML = "";
})

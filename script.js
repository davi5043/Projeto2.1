let titulo = document.getElementById("titulo")
let textEntrada = document.querySelector("#entrada")
let lista = document.getElementById("lista")
let itensComprados = document.getElementById("itensComprados")
let itensAFazer = document.getElementById("itensAFazer")

document.getElementById("btnAdicionar").addEventListener("click", function (event) {
    event.stopPropagation()

    let texto = textEntrada.value.trim()
    if (texto !== "") {
        let li = document.createElement("li")
        li.textContent = texto


        li.addEventListener("click", function (e) {
            li.classList.toggle("feito")
            contarItens()
        })


        let botaoRemover = document.createElement("span")
        botaoRemover.textContent = " - Clique Aqui E Remova [ x ]"
        botaoRemover.classList.add("btnRemover")

        botaoRemover.addEventListener("click", function (e) {
            e.stopPropagation()
            li.remove()
            contarItens()
        })

        li.appendChild(botaoRemover)
        lista.appendChild(li)

        textEntrada.value = ""
        contarItens()
    } else {
        alert("O Campo está Vazio, Digite Novamente!")
    }
})

document.getElementById("btnLimpar").addEventListener("click", function () {
    lista.innerHTML = ""
    contarItens()
})

function contarItens() {
    let itens = document.querySelectorAll("#lista li")
    let totalComprados = 0

    itens.forEach(item => {
        if (item.classList.contains("feito")) {
            totalComprados++
        }
    })

    let totalItens = itens.length
    let restantes = totalItens - totalComprados

    itensComprados.innerText = totalComprados
    itensAFazer.innerText = restantes
}

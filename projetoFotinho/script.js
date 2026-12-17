const azul = document.getElementById("button1")
const amarelo = document.getElementById("button2")
const vermelho = document.getElementById("button3")

const botoes = [azul, amarelo, vermelho]
let contazul = 0

botoes.forEach((botao) => {
    botao.addEventListener("click", (event) =>{
    event.preventDefault()

    window.location.reload()
    })
})

function warnMissingElement (element){
    console.warn(`[Sistema] O elemento '${element}' não foi encontrado.`)
}



const saudacao = document.querySelector("#saudacao-atleta")

const horario = new Date()
const hourNow = horario.getHours()

if (hourNow < 12){
    window.alert("Treino matinal liberado!!")
    console.log("Treino matinal liberado!!")
} if(hourNow > 12 || hourNow < 18){
    window.alert("Boa tarde foco no treino")
    console.log("Boa tarde foco no treino")
} else {
    window.alert("Descanso merecido")
    console.log("Descanso merecido")
}

/*Missão 2: Banner Motivacional (Eventos de Mouse)
Capture a seção #banner-foco.
Adicione o evento mouseover para injetar a classe .foco-total.
Adicione o evento mouseout para retirar a classe .foco-total.
 */

const banner = document.querySelector("#banner-foco")

banner.addEventListener("mouseover", ()=>{
    banner.classList.add("foco-total")
})

banner.addEventListener("mouseleave", () => {
    banner.classList.remove("foco-total")
})

/*
 Missão 3: Calculadora de Hidratação (Input com Tratamento)
Capture o #peso-aluno. Adicione o evento input.
Multiplique o .value por 35 e exiba no #meta-agua.
Regra Extra: O número inserido pelo usuário costuma vir como "texto". Garanta o uso do comando Number() na conversão para que o cálculo matemático não corra risco de falhar.
 */

const peso = document.querySelector("#peso-aluno")
const metaWater = document.querySelector("#meta-agua")

peso.addEventListener("input", (event)=>{
    const valorDigitado = Number(event.target.value)

    metaWater.textContent = (valorDigitado * 35)
})


/* Missão 4: O Diário de Refeições (Click com Emojis)
Capture o #btn-registrar, o #nome-refeicao e a div #lista-refeicoes.
No clique do botão, adicione o card usando innerHTML +=.
Regra de Exibição: Você deve concatenar a palavra "Prato:" antes do que o usuário digitou. Exemplo da tag: <article class="card-refeicao"><h3>🥗 Prato: [NOME DA REFEIÇÃO]</h3></article>.
 */

const btnRegister = document.querySelector("#btn-registrar")
const nameMeal = document.querySelector("#nome-refeicao")
let listMeal = document.querySelector("#lista-refeicoes")

nameMeal.addEventListener("input", (event)=> {
    const meal = event.target.value
    if (btnRegister){
        btnRegister.addEventListener("click", ()=>{
            listMeal.innerHTML += (`Prato:${meal}`)
            
        })
    }
})




/*
Missão 5: Dia de Jejum (Limpeza com Aviso Visual)
Capture o botão #btn-zerar. Adicione o evento de clique.
Esvazie a div #lista-refeicoes.
Regra Extra: Imediatamente APÓS esvaziar a lista, dispare um window.alert("Diário reiniciado com sucesso para amanhã!") na tela do usuário.
 */


const btnZerar = document.querySelector("#btn-zerar")
if(btnZerar){
    btnZerar.addEventListener("click", ()=>{
        listMeal.innerHTML = ""
        window.alert("Diário reiniciado com sucesso para amanhã!")
    })
} else {
    warnMissingElement('Botão zerar')
}

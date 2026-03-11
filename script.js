const busca = document.getElementById("busca");

if(busca){

busca.addEventListener("keyup",()=>{

let termo = busca.value.toLowerCase()

let cards = document.querySelectorAll(".card")

cards.forEach(card=>{

let texto = card.innerText.toLowerCase()

if(texto.includes(termo)){
card.style.display="block"
}else{
card.style.display="none"
}

})

})

}
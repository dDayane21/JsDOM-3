let remainingTime = document.querySelector('#remainingTime') // tempo rimanente che visualizzaremo
let countdownInput = document.querySelector('#countdown-input') // elemento che permetterà all'utente di inserire i secondi
let startBtn = document.querySelector('#startBtn') 
let stopBtn = document.querySelector('#stopBtn')
let resettBtn = document.querySelector('#resetBtn')

let interval;
let counter;
let remaingSeconds = 0

startBtn.addEventListener('click', ()=>{
    clearInterval(interval)
    counter = countdownInput.value // secondi che inserirà l'utente

    if(remaingSeconds !== 0){
        counter = remaingSeconds;
    }

    interval = setInterval(() =>{
        if(counter < 0){
            clearInterval(interval)
            remainingTime.innerHTML = `tempo scaduto`
        }else{
            remainingTime.innerHTML = counter
            counter --
        }
    }, 1000);
})

stopBtn.addEventListener('click', ()=>{
    clearInterval(interval)
    remaingSeconds = counter
})

resettBtn.addEventListener('click', ()=>{
    countdownInput.value = ``
    clearInterval(interval)
    remainingTime.innerHTML = ``
})
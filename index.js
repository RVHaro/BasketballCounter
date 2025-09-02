let counterHome = 0
const homeEl=document.getElementById('counter-home')
let counterGuest = 0
const guestEl=document.getElementById('counter-guest')


function addPoints(team,points){
    if(team === homeEl){
        counterHome += points
        homeEl.textContent= counterHome
    } else if(team === guestEl){
        counterGuest += points
        guestEl.textContent= counterGuest
}
}


document.getElementById('plus-1h').addEventListener('click', function(){
    addPoints(homeEl,1)
})

document.getElementById('plus-2h').addEventListener('click', function(){
    addPoints(homeEl,2)
})

document.getElementById('plus-3h').addEventListener('click', function(){
    addPoints(homeEl,3)
})

document.getElementById('plus-1g').addEventListener('click', function(){
    addPoints(guestEl,1)
})

document.getElementById('plus-2g').addEventListener('click', function(){
    addPoints(guestEl,2)
})

document.getElementById('plus-3g').addEventListener('click', function(){
    addPoints(guestEl,3)
})

document.getElementById('btn-newgame').addEventListener('click', function(){
     document.getElementById('results').innerHTML +=`</br>Home:${counterHome} - Guest: ${counterGuest} </br>`
    counterHome = 0
    homeEl.textContent = counterHome
    counterGuest = 0
    guestEl.textContent = counterGuest
    
})
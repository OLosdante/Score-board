const aPlusOne = document.getElementById('one');
const aPlusTwo = document.getElementById('two');
const aPlusThree = document.getElementById('three');
const bPlusOne = document.getElementById('a');
const bPlusTwo = document.getElementById('b');
const bPlusThree = document.getElementById('c');
let home = 0
let guest = 0
const homeScore = document.getElementById('home_score');
const guestScore = document.getElementById('guest_score');
const endBtn = document.getElementById('end_btn');
const resetBtn = document.getElementById('reset_btn');
let winnerText = document.getElementById('winner');
let scoreText = document.getElementById('score');

resetBtn.addEventListener('click', function(){
    home = 0
    guest = 0
    homeScore.innerText = home
    guestScore.innerText = guest
    winnerText.innerText = "WINNER"
    scoreText.innerText = "SCORE"

})

endBtn.addEventListener('click', function(){

    if (home > guest){
        winnerText.innerText = "WINNER: HOME"
        scoreText.innerText = "SCORE: " + home 
    } else if (guest > home){
        winnerText.innerText = "WINNER: GUEST"
        scoreText.innerText = "SCORE: " + guest 
    } else {
        winnerText.innerText = "IT'S A TIE"
        scoreText.innerText = "SCORE: " + home + " - " + guest
    }
            home = 0
            guest = 0
       
            homeScore.innerText = home
            guestScore.innerText = guest
})


aPlusOne.addEventListener('click', function(){
    home += 1
    homeScore.innerText = home

})
aPlusTwo.addEventListener('click', function(){
    home += 2
    homeScore.innerText = home
})
aPlusThree.addEventListener('click', function(){
    home += 3
    homeScore.innerText = home
})

bPlusOne.addEventListener('click', function(){
    guest += 1
    guestScore.innerText = guest
})
bPlusTwo.addEventListener('click', function(){
    guest += 2
    guestScore.innerText = guest
})
bPlusThree.addEventListener('click', function(){
    guest += 3
    guestScore.innerText = guest
})



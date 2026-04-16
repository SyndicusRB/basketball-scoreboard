let scoreHome = document.getElementById("score-home")
let scoreGuest = document.getElementById("score-guest")

let homeCount = 0
let guestCount = 0

function homeOne() {
    homeCount += 1
    scoreHome.textContent = homeCount
}
function homeTwo() {
    homeCount += 2
    scoreHome.textContent = homeCount
}
function homeThree() {
    homeCount += 3
    scoreHome.textContent = homeCount
}

function guestOne() {
    guestCount += 1
    scoreGuest.textContent = guestCount
}
function guestTwo() {
    guestCount += 2
    scoreGuest.textContent = guestCount
}
function guestThree() {
    guestCount += 3
    scoreGuest.textContent = guestCount
}

function newGame() {
    homeCount = 0
    scoreHome.textContent = homeCount 
    guestCount = 0
    scoreGuest.textContent = guestCount
}


const hourHand = document.querySelector('.hour-hand')
const minuteHand = document.querySelector('.minute-hand')
const secondHand = document.querySelector('.second-hand')

function updateClock() {
    const now = new Date()

    const seconds = now.getSeconds()
    const secondsDegrees = (seconds / 60) * 360
    secondHand.style.transform = `translateX(-50%) rotate(${secondsDegrees}deg)`

    const minutes = now.getMinutes()
    const minutesDegrees = ((minutes + seconds / 60) / 60) * 360
    minuteHand.style.transform = `translateX(-50%) rotate(${minutesDegrees}deg)`

    const hours = now.getHours()
    const hoursDegrees = ((hours % 12 + minutes / 60) / 12) * 360
    hourHand.style.transform = `translateX(-50%) rotate(${hoursDegrees}deg)`
}

setInterval(updateClock, 1000)
updateClock()

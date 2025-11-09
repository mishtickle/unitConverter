/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const input = document.getElementById("input")
const container = document.getElementById("container-btm")
const btn = document.getElementById("convert-btn")

function inputText(unit1, unit2, number1, number2, value){
    return txt = `<p>${value} ${unit1} = ${number1} ${unit2} | ${value} ${unit2} = ${number2} ${unit1}</p></div>`
}

btn.addEventListener('click', function(){
    let value = Number(input.value)
    let meterfoot = (value * 3.281).toFixed(3)
    let footmeter = (value / 3.281).toFixed(3)
    let litergallon = (value * 0.264).toFixed(3)
    let gallonliter = (value / 0.264).toFixed(3)
    let kilopound = (value * 2.204).toFixed(3)
    let poundkilo = (value / 2.204).toFixed(3)
    let string = ""
    string += `<div class="container" id="meterfoot">`
    string += "<h2>Length (Meter/Feet)</h2>"
    string += inputText("meters", "feet", meterfoot, footmeter, value)
    string += `<div class="container" id="litergallon">`
    string += "<h2>Volume (Liters/Gallons)</h2>"
    string += inputText("liters", "gallons", litergallon, gallonliter, value)
    string += `<div class="container" id="kilopound">`
    string += "<h2>Mass (Kilograms/Pounds)</h3>"
    string += inputText("kilos", "pounds", kilopound, poundkilo, value)
    container.innerHTML = string
})






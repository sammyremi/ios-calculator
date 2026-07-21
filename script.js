function add(num1, num2){
 return num1 + num2
}

function subtract(num1, num2){
 return num1 - num2
}

function multiply(num1, num2){
 return num1 * num2
}

function divide(num1, num2){
 return num1 / num2
}


function operate(operator, num1, num2){

    switch(operator) {

        case "+":
            return add(num1, num2)

        case "-":
            return subtract(num1, num2)

        case "*":
            return multiply(num1, num2)

        case "/":
            return divide(num1, num2)
    }
}

let firstNumber = ""
let secondNumber = ""
let operator = ""




function clickedButton(){
    let btns = document.querySelectorAll("button")

    for (let btn of btns){

        btn.onclick = () => updater(btn);

    }
}

function resultGetter(){
    let display = document.querySelector(".display-screen")
    result = operate(operator, parseInt(firstNumber), parseInt(secondNumber))
    firstNumber = result
    secondNumber = ""
    display.textContent = result

}


function updater(btn){
    let display = document.querySelector(".display-screen")
    let symbols = ["*", "/", "%", "-", "+"]
    let equate = "="
    let alloweed = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "."]

    if (btn.textContent === "=" && firstNumber != "" && secondNumber != ""){
        resultGetter()
    }


    if (btn.textContent.toLowerCase() === "ac"){
        clearAll()
    }

    if (alloweed.includes(btn.textContent) || symbols.includes(btn.textContent)){

        if (operator && firstNumber != "" && secondNumber != ""){
            resultGetter()
        }
        
        if (operator && alloweed.includes(btn.textContent)){
            secondNumber += btn.textContent 
            display.textContent = secondNumber
        }else if (symbols.includes(btn.textContent)){
            operator = btn.textContent
        }else {
            firstNumber += btn.textContent
            display.textContent = firstNumber
        }
    }
    
    console.log(btn.textContent, display, firstNumber, secondNumber)
}


function clearAll(){
    let display = document.querySelector(".display-screen")
    firstNumber = ""
    secondNumber = ""
    operator = ""
    display.textContent = 0
}



clickedButton()
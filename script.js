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

// function updateFirstNumber(){
//     let arr = []
    
// }

// function updateSecondNumber(){

// }

let firstNumber = ""
let secondNumber = ""



function clickedButton(){
    let btns = document.querySelectorAll("button")

    for (let btn of btns){

        btn.onclick = () => updater(btn);

    }
}


function updater(btn){
    let display = document.querySelector(".display-screen")
    
    if (typeof(+btn.textContent) == "number"){
        firstNumber += btn.textContent
    }
    
    console.log(btn.textContent, display, firstNumber)
    display.textContent = firstNumber

}


function clearAll(){
    let display = document.querySelector(".display-screen")
    firstNumber = ""
    secondNumber = ""
    display.textContent = 0
}



clickedButton()
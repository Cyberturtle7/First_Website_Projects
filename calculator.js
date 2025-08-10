document.getElementById("myBtn").onclick = function(){

    document.getElementById("myH3").textContent="";

    let firstNum;
    let secondNum;

    firstNum = window.prompt("Enter your first number:")
    firstNum = Number(firstNum)

    secondNum = window.prompt("Enter your second number:")
    secondNum = Number(secondNum)

    document.getElementById("myBtn1").onclick = function(){
        result = firstNum + secondNum
        document.getElementById("myH3").textContent=`The result is ${result}.`
        console.log(result);
    }

    document.getElementById("myBtn2").onclick = function(){
        result = firstNum - secondNum
        document.getElementById("myH3").textContent=`The result is ${result}.`
        console.log(result);
    }

    document.getElementById("myBtn3").onclick = function(){
        result = firstNum * secondNum
        document.getElementById("myH3").textContent=`The result is ${result}.`
        console.log(result);
    }

    document.getElementById("myBtn4").onclick = function(){
        result = firstNum / secondNum
        document.getElementById("myH3").textContent=`The result is ${result}.`
        console.log(result);
    }
}
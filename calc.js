let a = '';
let b = '';
let sign = '';
let finish = false;

let digital = ["0", "1", "2", "3", "4", "5", "6", "7","8","9", "."]
let actions = ["-", "+", "*", "/", "=" ]

const out = document.querySelector(".calc-screen p")

function clearAll (){
    a = "",
    b = "",
    sign = "",
    out.textContent = 0
}

document.querySelector(".ac").onclick = clearAll;

document.querySelector(".buttons").onclick = (happen) =>{
    if (!happen.target.classList.contains("btn")) {return}
    if (happen.target.classList.contains("ac")) {return}

    out.textContent = '';
    const key = happen.target.textContent
    if(digital.includes(key)){
        if (b === '' && sign === '') {
        a += key
        out.textContent = a
        }
     else if (a !== '' && sign !==  ''){
        b += key
        out.textContent = b
        console.log(a,b, sign);
    }
      return;  
    } 
    if (actions.includes(key)&& key!== "=") {
        sign = key
        out.textContent = sign
        return;
    }
    if (key === "=") {
            doCalculation();
        return;
    }

    
}
    function doCalculation() {
    let result;
    const numA = parseFloat(a);
    const numB = parseFloat(b);
   

    switch (sign) {
        case "+":
            result = numA + numB;
            break;
        case "-":
            result = numA - numB;
            break;
        case "*":
            result = numA * numB;
            break;
        case "/":
            if (numB === 0) {
                out.textContent = "Error";
                return;
            }
            result = numA / numB;
            break;
        default:
            return;
    }
    a = result.toFixed(8).replace(/\.?0+$/, "");
    b = '';
    sign = '';
    finish = true;
    out.textContent = a;
}

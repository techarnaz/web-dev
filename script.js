const display = document.getElementById('display');
let current = "0";
let previous = null;
let operator = null;

document.querySelectorAll('[data-num]').forEach(btn => {
    btn.addEventListener('click' , () =>{
        if (current === "0") {
            current = btn.dataset.num;
        }else{
            current += btn.dataset.num;
        }
        display.textContent = current;
    });
});

document.getElementById('clear').addEventListener('click', () => {
  current = "0";
  previous = null;
  operator = null;
  display.textContent = current;
});


document.querySelectorAll('[data-op]').forEach(btn => {
    btn.addEventListener('click' , () => {
        previous = current;
        operator = btn.dataset.op;
        current = "0";

    });
});

document.getElementById('equals').addEventListener('click' , () => {
  if (operator === null || previous === null) return;
    let a = parseFloat(previous);
    let b = parseFloat(current);
    let result;
    if (operator === '+') result = a + b;
    if (operator === '-') result = a - b;
    if (operator === '*') result = a * b;
    if (operator === '÷') result = a / b; 
      

    current = result.toString();
    display.textContent = current;
    operator = null;
    previous = null;
});

document.querySelectorAll('[data-op]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (operator && previous !== null) {
      current = compute(previous, current, operator).toString();
    }
    previous = current;
    operator = btn.dataset.op;
    current = "0";
    display.textContent = current;
  });
});

function compute(a, b, op) {
  a = parseFloat(a); 
  b = parseFloat(b);

  if (op === '+') return a + b;
  else if (op === '-') return a - b;
  else if (op === '*') return a * b;
  else if (op === '÷') {
    if (b === 0) return "Error" ;
    return a / b;
  }
}
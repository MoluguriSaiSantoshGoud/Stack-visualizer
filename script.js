const stackContainer = document.getElementById('stack');
const messageEl = document.getElementById('message');
const maxSize = prompt("enter the size");
let stack = [];
document.getElementById('pushBtn').onclick = () => {
  const val = document.getElementById('valueInput').value.trim();
  if (val === '') return alert('Enter a value');
  if (stack.length >= maxSize) {
   
    messageEl.textContent =alert("'Stack Overflow!'") ;
   
    return;
  }
  stack.push(val);
  renderStack();
};

document.getElementById('popBtn').onclick = () => {
  if (stack.length === 0) {
    messageEl.textContent = alert("'Stack Underflow!'");

   
    
    return;
  }
  stack.pop();
  renderStack();
};

document.getElementById('resetBtn').onclick = () => {
  stack = [];
  renderStack();
};

function renderStack() {
  stackContainer.innerHTML = '';
  messageEl.textContent = '';
  for (let i = stack.length - 1; i >= 0; i--) {
    const el = document.createElement('div');
    el.className = 'stack-element';
    el.textContent = stack[i];
    stackContainer.appendChild(el);
  }
}

  
 

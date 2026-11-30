let calculation = localStorage.getItem('calculation') || '';
  displayCalculation();
  function updateCalculation(value) {
    calculation += value;
    saveCalculation()
    // console.log(calculation);
    displayCalculation()
  }
  function saveCalculation() {
    localStorage.setItem('calculation', calculation)
  }
  function displayCalculation() {
    document.querySelector('.js-calculation'). 
      innerHTML = calculation
    saveCalculation()
  }
  function backSpace() {
    calculation = String(calculation).slice(0, -1)
    displayCalculation()
  }
  const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/', '.', '(', ')']
document.body.addEventListener('keydown', function keyboardPress(event) {
  if (allowedKeys.includes(event.key)) {
    updateCalculation(event.key);
  } else if (event.key === 'Enter') {
    calculation = eval(calculation);
    displayCalculation()
  } else if (event.key === 'Backspace') {
    backSpace()
  } else if (event.key === 'c' || event.key === 'C') {
    calculation = '';
    displayCalculation()
  }

});


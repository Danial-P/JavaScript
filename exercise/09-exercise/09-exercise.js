function typeInPage() {
  const inputElement = document.querySelector
    ('.js-input');
  document.querySelector('.js-message').
    innerHTML = inputElement.value
}
function handleCostKeydown(event) {
  if (event.key === 'Enter') {
    calculateTotal() 
  }
}
function calculateTotal() {
  const inputElement = document.querySelector
    ('.js-cost-input')
  let cost = Number(inputElement.value * 100); 
  
  if (cost < 4000) {
    cost += 1000 
  }
  document.querySelector('.js-total').
    innerHTML = `Your Total Cost: $${cost / 100}`
}
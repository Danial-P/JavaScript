function gaming(selector) {
  const button = document.querySelector(selector);
  if (!button.classList.contains('is-toggled')) {
    turnOffPreviousButton()
    button.classList.add('is-toggled');
  } else {
    button.classList.remove('is-toggled');
  }
}
function turnOffPreviousButton() {
  const previousButton = document.querySelector
    ('.is-toggled')
    if (previousButton) {
      previousButton.classList.remove('is-toggled')
    }
}

function handleCostKeydown(event) {
  if (event.key === 'Enter') {
    calculateTotal() 
  }
}
function calculateTotal() {
    const isError = document.querySelector('.error')
  const inputElement = document.querySelector
    ('.js-cost-input')
  let cost = inputElement.value  * 100

  if (isError) {
    isError.classList.remove('error')
  }
  if (cost < 4000 && cost >= 0) {
    cost += 1000
    totalText(`Your Total Cost: $${cost / 100}`)
  }
  if (cost < 0) {
    lessThan0()
  }
  if (cost >= 4000) {
    totalText(`Your Total Cost: $${cost / 100}`)
  }
}

function lessThan0() {
  const insideTxt = document.querySelector('.js-total')

  totalText('Error: cost cannot be less than $0')
  insideTxt.classList.add('error')
}
function totalText(theText) {
  document.querySelector('.js-total')
    .innerHTML = theText
}

/* 
function handleCostKeydown(event) {
  if (event.key === 'Enter') {
    calculateTotal();
  }
}

function calculateTotal() {
  const inputElement = document.querySelector('.js-cost-input');
  let cost = Number(inputElement.value);

  document.querySelector('.js-total-cost')
    .innerHTML = '';
  document.querySelector('.js-error-message')
    .innerHTML = '';

  if (cost < 0) {
    document.querySelector('.js-error-message')
      .innerHTML = 'Error: cost cannot be less than $0';
    return;
  }

  if (cost < 40) {
    cost = cost + 10;
  }

  document.querySelector('.js-total-cost')
    .innerHTML = `$${cost}`;
}
*/




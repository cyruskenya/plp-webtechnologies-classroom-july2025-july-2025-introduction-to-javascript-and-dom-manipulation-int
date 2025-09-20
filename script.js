// -----------------------------
// Part 1: Variables & Conditionals
// -----------------------------

// DOM elements for Part 1
const ageInput = document.getElementById('ageInput');
const checkAgeBtn = document.getElementById('checkAgeBtn');
const ageResult = document.getElementById('ageResult');

checkAgeBtn.addEventListener('click', () => {
  // Capture user input - age
  const age = parseInt(ageInput.value);

  // Check if input is valid number
  if (isNaN(age) || age < 0) {
    ageResult.textContent = 'Please enter a valid age.';
    return;
  }

  // Use conditionals to determine message
  if (age < 18) {
    ageResult.textContent = 'You are a minor.';
  } else if (age >= 18 && age < 65) {
    ageResult.textContent = 'You are an adult.';
  } else {
    ageResult.textContent = 'You are a senior.';
  }
});


// -----------------------------
// Part 2: Functions - Reusability
// -----------------------------

// DOM elements for Part 2
const priceInput = document.getElementById('priceInput');
const quantityInput = document.getElementById('quantityInput');
const calcTotalBtn = document.getElementById('calcTotalBtn');
const totalResult = document.getElementById('totalResult');

/**
 * Function to calculate total cost
 * @param {number} price - price of single item
 * @param {number} quantity - number of items
 * @returns {number} - total price
 */
function calculateTotal(price, quantity) {
  return price * quantity;
}

/**
 * Function to format a number as currency string
 * @param {number} amount
 * @returns {string}
 */
function formatCurrency(amount) {
  return '$' + amount.toFixed(2);
}

calcTotalBtn.addEventListener('click', () => {
  const price = parseFloat(priceInput.value);
  const quantity = parseInt(quantityInput.value);

  if (isNaN(price) || price < 0 || isNaN(quantity) || quantity < 0) {
    totalResult.textContent = 'Please enter valid price and quantity.';
    return;
  }

  const total = calculateTotal(price, quantity);
  totalResult.textContent = `Total Cost: ${formatCurrency(total)}`;
});


// -----------------------------
// Part 3: Loops - Repetition
// -----------------------------

// DOM elements for Part 3
const showFruitsBtn = document.getElementById('showFruitsBtn');
const fruitList = document.getElementById('fruitList');
const countdownBtn = document.getElementById('countdownBtn');
const countdownDisplay = document.getElementById('countdownDisplay');

const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

// Using forEach to populate fruit list
showFruitsBtn.addEventListener('click', () => {
  // Clear previous list
  fruitList.innerHTML = '';

  fruits.forEach((fruit) => {
    const li = document.createElement('li');
    li.textContent = fruit;
    fruitList.appendChild(li);
  });
});

// Countdown using a for loop and setTimeout for effect
countdownBtn.addEventListener('click', () => {
  countdownDisplay.textContent = ''; // clear previous

  for (let i = 5; i > 0; i--) {
    setTimeout(() => {
      countdownDisplay.textContent = `Countdown: ${i}`;
      if (i === 1) {
        setTimeout(() => {
          countdownDisplay.textContent = 'Liftoff!';
        }, 1000);
      }
    }, (5 - i) * 1000);
  }
});


// -----------------------------
// Part 4: DOM Manipulation
// -----------------------------

// DOM elements for Part 4
const toggleThemeBtn = document.getElementById('toggleThemeBtn');
const addItemBtn = document.getElementById('addItemBtn');
const dynamicList = document.getElementById('dynamicList');

// Toggles dark/light theme on body by adding/removing class
toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
});

// Add new list item with current timestamp when button clicked
addItemBtn.addEventListener('click', () => {
  const li = document.createElement('li');
  const now = new Date();
  li.textContent = `New item added at ${now.toLocaleTimeString()}`;
  dynamicList.appendChild(li);
});



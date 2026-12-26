const words = ['hello', 'world', 'search', 'good', 'search'];
let index = -1
for (let i = 0; i < words.length; i++) {
  const element = words[i];
  if (element === 'search') {
    index = i
    break;
  }
}
console.log(index);

const colors = ['green', 'red', 'blue', 'red']
function findIndex(array, word) {
  for (let i = 0; i < array.length; i++) {
    const element = array[i] 
    if (element === word) {
      return i;
    }
  }
  return -1;
}
console.log(findIndex(colors, 'red'));
console.log(findIndex(colors, 'yellow'));

const foods = ['egg', 'apple', 'egg', 'egg', 'ham']
function removeEgg(array) {
  const reversedarray = array.reverse().slice()
  const result = []
  let eggCount = 0
  reversedarray.reverse()
 for (let i = 0; i < reversedarray.length; i++) {
  const element = reversedarray[i]
  
  if (element === 'egg' && eggCount < 2) {
    eggCount ++
    continue;
  }
  result.push(element);
 } 
 result.reverse()
 return result;
}
console.log(removeEgg(foods));
console.log(foods);

const fizzBuzzGame = []
for (let i = 1; i <= 20; i++) {
  const element = [i];
  if (element % 3 === 0 && element % 5 === 0) {
    fizzBuzzGame.push('FizzBuzz')
  } else if (element % 3 === 0) {
    fizzBuzzGame.push('Fizz')
  } else if (element % 5 === 0) {
    fizzBuzzGame.push('Buzz')
  } else{
    fizzBuzzGame.push(i)
  }
  
}
console.log(fizzBuzzGame);

function findIndex2(array, word) {
  for (let i = 0; i < array.length; i++) {
    const element = array[i] 
    if (element === word) {
      return i;
    }
  }
  return -1;
}

function unique(array) {
  const nonDuplicates = []
  for (let i = 0; i < array.length; i++) {
    const element = array[i];
    if (findIndex2(nonDuplicates, element) === -1) {
      nonDuplicates.push(element)
    }  
  }
  return nonDuplicates;
}
console.log(unique(colors));
console.log(unique(['red', 'green', 'green', 'red']));

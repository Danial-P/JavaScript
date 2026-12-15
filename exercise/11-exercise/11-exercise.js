/*

const nums = [10, 20, 22, 26, 29, 30]
nums[5] = 99
const empty = [] 
const result = arraySwap(nums)

// const nums10 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
// for (let i = 0; i < nums10.length; i += 2) {
//   const element = nums10[i];
// console.log(element);
// }


// for (let i = 0; i <= 10; i += 2) {
//   console.log(i);
// }

// for (let i = 5; i >= 0; i--) {
//   console.log(i);  
// }

let i = 0
while (i <= 10) {
  console.log(i);
  i ++  
}
let x = 5
while (x >= 0) {
  console.log(x);
  x--
}


function getLastValue(array) {
  // const lastValue = array.length - 1
  //  return array[lastValue];
  return array[array.length - 1];
}
function arraySwap(array) {
  let temp = array[0]
  array[0] = array[array.length -1]
  array[array.length -1] = temp
  return array;
}

console.log(getLastValue(nums));
console.log(getLastValue(empty));
// console.log(getLastValue());

console.log(result);
console.log(arraySwap(nums));

const num2 = [1, 2, 3, 4, 5]
const num3 = [-5, -1, 40, 99]

function addOne(array) {
  let num2Result = []

  for (let i = 0; i < array.length; i++) {
    num2Result.push(array[i] + 1);
  }
  console.log(num2Result);
}
addOne(num2)
addOne(num3)
  
function addNum(array, num) {
  let result =[]
  for (let i = 0; i < array.length; i++) {
    result.push(array[i] + num)
  }
  return result;
}
console.log(addNum([1, 2, 3], 7));
console.log(addNum([10, 20, 30], 5));

function addArrays(array1, array2) {
  const result = []

  for (let i = 0; i < array1.length; i++) {
    result.push(array1[i] + array2[i])    
  }
  return result;
}
console.log(addArrays([1, 1, 2], [2, 2, 3]));
console.log(addArrays([2, 3, 4], [4, 3, 2]));

function countPositive(nums) {
  let count = 0
  for (let i = 0; i < nums.length; i++) {
    const element = nums[i];
    if (element > 0) {
      count ++
    }
  }
  return count;
}
console.log(countPositive([-1, 0, 9, -5, 1, 85]));


function minMax(nums) {
  const minMaxObject = {}
  let tempMin = nums[0]
  let tempMax = nums[0]
  if (nums.length === 0) {
    minMaxObject.min = null
    minMaxObject.max = null

    return minMaxObject;  
  }
  for (let i = 1; i < nums.length; i++) {
    const element = nums[i];
    

    if (element < tempMin) {
      tempMin = element
    } else if (element > tempMax) {
      tempMax = element
    }
    
  }
minMaxObject.min = tempMin
minMaxObject.max = tempMax
  
return minMaxObject
} 

// function minMax(nums) {
  
//   const result = {
//     min: null,
//     max: null
//   };

//   for (let i = 0; i < nums.length; i++) {
//     const value = nums[i];

//     if (result.min === null || value < result.min) {
//       result.min = value;
//     }
//     if (result.max === null || value > result.max) {
//       result.max = value;
//     }
//   }
//   return result;
// }


console.log(minMax([1, -3, 5]));
console.log(minMax([1, 3, 45, -6, -32, 34, 7, 83]));
console.log(minMax([-1, -85, -23, -3]));
console.log(minMax([7]));
console.log(minMax([]));

function countWords(words) {
  const theCount = {}
  for (let i = 0; i < words.length; i++) {
    const element = words[i];
    if (theCount[element]) {
      theCount[element] += 1
    } else {
      theCount[element] = 1
    }
  }
  return theCount;
}

console.log(countWords(['apple','grape', 'apple','banana' ,'apple']));

*/

const nums = [10, 20, 30]
nums[2] = 99
console.log(nums);

function getLastValue(array) {
  const lastIndex = array.length - 1
  return array[lastIndex]
}
console.log(getLastValue([12, 20, 5]));


function arraySwap(array) {
  const lastIndex = array.length - 1

  const firstValue = array[0]
  const lastValue = array[lastIndex]
  console.log(lastIndex);
  array[0] = lastValue
  array[lastIndex] = firstValue
  return array;
}
console.log(arraySwap([3, 5, 7, 9]));

for (let i = 0; i <= 10; i += 2) {
  console.log(i);
}
for (let i = 5; i >= 0; i--) {
 console.log(i);
}


function addOne(array) {
  const numberResult = []

  for (let i = 0; i < array.length; i++) {

    const element = array[i];
    numberResult.push(array[i] + 1)
  }
  return numberResult;
  }
  console.log(addOne([-2, -1, 0, 1, 2, 3]));

function addNum(array, num) {
  const result = []

  for (let i = 0; i < array.length; i++) {

    const element = array[i];
    result.push(array[i] + num)
  }
  return result;
}
console.log(addNum([-2, -1, 0, 1, 2, 99], 2));

function addArrays(array1, array2) {
const result = []

  for (let i = 0; i < array1.length; i++) {

    result.push(array1[i] + array2[i])
  }
  return result;
}
console.log(addArrays([1, 1, 2], [2, 2, 1]));
console.log(addArrays([1, 2, 3], [4, 5, 6]));

function countPositive(nums) {
  let count = 0

  for (let i = 0; i < nums.length; i ++) {
    const element = nums[i]
    if (element > 0) {
      count ++
    }
  }
  return count;
}
console.log(countPositive([3, 0, -4, -9, 128137426]));

function minMax(numbers) {
  const result = {
    min: null,
    max: null
  }

  for (let i = 0; i < numbers.length; i++) {
    const element = numbers[i];
    if (result.min === null || result.min > element) {
      result.min = element
    } 
    if (result.max === null || result.max < element) {
      result.max = element
    }
  }
  return result;
}
console.log(minMax([]));


function countWords(words) {
  const count = {}

  for (let i = 0; i < words.length; i++) {
    const element = words[i];
    if (count[element]) {
      count[element] ++
    } else {
      count[element] = 1
    }
  }
  return count;
}
console.log(countWords(['apple', 'grape', 'apple']));




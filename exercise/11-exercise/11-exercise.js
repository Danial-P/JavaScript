const nums = [10, 20, 22, 26, 29, 30]
nums[5] = 99
const empty = [] 
const result = arraySwap(nums)

const nums10 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
for (let i = 0; i < nums10.length; i += 2) {
  const element = nums10[i];
console.log(element);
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













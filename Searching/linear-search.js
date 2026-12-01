
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}

// Test
const numbers = [10, 25, 30, 45, 50];
const target = 30;

const result = linearSearch(numbers, target);

console.log("Array:", numbers);
console.log("Target:", target);
console.log("Result:", result);

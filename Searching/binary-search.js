
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

// Test
const numbers = [10, 20, 30, 40, 50, 60, 70];
const target = 50;

const result = binarySearch(numbers, target);

console.log("Array:", numbers);
console.log("Target:", target);
console.log("Result:", result);

# Algorithm Tasks
 
A collection of fundamental algorithms implemented in **JavaScript**, covering searching and sorting algorithms, with practical examples and built-in JavaScript methods.
 
Each file is self-contained: it has the algorithm, plus a small test at the bottom that prints the result to the console.
 
## Project Structure
 
```
algorithm_tasks/
├── Searching/
│   ├── linear-search.js
│   └── binary-search.js
├── Sorting/
│   ├── bubble-sort.js
│   ├── selection-sort.js
│   ├── insertion-sort.js
│   ├── merge-sort.js
│   └── quick-sort.js
└── Built-in/
    └── built-in-sort.js
```
 
## Algorithms
 
### Searching
 
| Algorithm | File | Time (Avg / Worst) | Space | Requires Sorted Array |
| --------- | ---- | ------------------ | ----- | --------------------- |
| Linear Search | `Searching/linear-search.js` | O(n) / O(n) | O(1) | No |
| Binary Search | `Searching/binary-search.js` | O(log n) / O(log n) | O(1) | Yes |
 
Both functions return the **index** of the target, or `-1` if it is not found.
 
### Sorting
 
| Algorithm | File | Time (Avg) | Time (Worst) | Space | In-place |
| --------- | ---- | ---------- | ------------ | ----- | -------- |
| Bubble Sort | `Sorting/bubble-sort.js` | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | `Sorting/selection-sort.js` | O(n²) | O(n²) | O(1) | Yes |
| Insertion Sort | `Sorting/insertion-sort.js` | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort | `Sorting/merge-sort.js` | O(n log n) | O(n log n) | O(n) | No |
| Quick Sort | `Sorting/quick-sort.js` | O(n log n) | O(n²) | O(n) | No |
 
**Notes**
 
- **Bubble Sort** stops early if a full pass makes no swaps (optimized with a `swapped` flag).
- **Merge Sort** uses divide and conquer: split the array, sort each half, then merge.
- **Quick Sort** uses the last element as the pivot and splits the rest into `left` / `right` arrays. It returns a new array instead of sorting in place.
### Built-in
 
`Built-in/built-in-sort.js` shows how JavaScript's `Array.prototype.sort()` behaves:
 
- **Default sort**: converts elements to strings, so `[40, 5, 100, 1, 25]` becomes `[1, 100, 25, 40, 5]`.
- **Ascending**: `.sort((a, b) => a - b)`
- **Descending**: `.sort((a, b) => b - a)`
It uses `[...numbers]` to copy the array first, because `.sort()` mutates the original.
 
## Getting Started
 
### Prerequisites
 
- [Node.js](https://nodejs.org/) installed
### Clone the repository
 
```bash
git clone https://github.com/Big-Abdallah/algorithm_tasks.git
cd algorithm_tasks
```
 
### Run any algorithm
 
```bash
node Sorting/bubble-sort.js
node Searching/binary-search.js
node Built-in/built-in-sort.js
```
 
## Example
 
```js
// Sorting/merge-sort.js
const numbers = [38, 27, 43, 3, 9, 82, 10];
 
console.log("Sorted:", mergeSort(numbers));
// Sorted: [3, 9, 10, 27, 38, 43, 82]
```
 
```js
// Searching/binary-search.js
const numbers = [10, 20, 30, 40, 50, 60, 70];
 
console.log("Result:", binarySearch(numbers, 50));
// Result: 4
```
 
## Author
 
**Abdallah** ([@Big-Abdallah](https://github.com/Big-Abdallah))
 

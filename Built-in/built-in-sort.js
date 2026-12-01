
const numbers = [40, 5, 100, 1, 25];

// Default Sort
const defaultSort = [...numbers].sort();

console.log("Default:", defaultSort);

// Ascending
const ascending = [...numbers].sort((a, b) => a - b);

console.log("Ascending:", ascending);

// Descending
const descending = [...numbers].sort((a, b) => b - a);

console.log("Descending:", descending);

// 1 masala

// function closestPair(arr, R) {
//   let minDiff = Infinity;
//   let res = [];

//   for (let i = 0; i < arr.length - 1; i++) {
//     let sum = arr[i] + arr[i + 1];
//     let diff = Math.abs(R - sum);

//     if (diff < minDiff) {
//       minDiff = diff;
//       res = [arr[i], arr[i + 1]];
//     }
//   }
//   return res;
// }

// // closestPair([21, 43, 11, 3, 45, 4, 32, 54], 35) → [4, 32]

// 2 masala

// function addFirstEven(arr) {
//   let firstEven = arr.find(x => x % 2 === 0);
//   if (firstEven === undefined) return arr;

//   return arr.map(x => x % 2 === 0 ? x + firstEven : x);
// }

// console.log(addFirstEven([1, 4, 5, 2, 33, 1, 8, 22]));

// 3 masala

// function addLastOdd(arr) {
//   let odds = arr.filter(x => x % 2 !== 0);
//   if (!odds.length) return [];

//   let lastOdd = odds[odds.length - 1];
//   return odds.map(x => x + lastOdd);
// }

// console.log(addLastOdd([2, 55, 2, 21, 44, 3]));

// 4 masala

// function swapMinMax(arr) {
//   let minIdx = arr.indexOf(Math.min(...arr));
//   let maxIdx = arr.indexOf(Math.max(...arr));

//   [arr[minIdx], arr[maxIdx]] = [arr[maxIdx], arr[minIdx]];
//   return arr;
// }

// console.log(swapMinMax([23, 43, 12, 56, 64]));

// 5 masala


// function zeroBetween(arr) {
//   let minIdx = arr.indexOf(Math.min(...arr));
//   let maxIdx = arr.indexOf(Math.max(...arr));

//   let start = Math.min(minIdx, maxIdx) + 1;
//   let end = Math.max(minIdx, maxIdx);

//   for (let i = start; i < end; i++) arr[i] = 0;
//   return arr;
// }

// console.log(zeroBetween([2, 54, 4, 11, 1, 34, 11]));

// 6 masala

// function reverseBetween(arr) {
//   let minIdx = arr.indexOf(Math.min(...arr));
//   let maxIdx = arr.indexOf(Math.max(...arr));

//   let start = Math.min(minIdx, maxIdx) + 1;
//   let end = Math.max(minIdx, maxIdx);

//   let mid = arr.slice(start, end).reverse();
//   arr.splice(start, mid.length, ...mid);
//   return arr;
// }

// console.log(reverseBetween([2, 54, 4, 11, 1, 34, 11]));

// 7 masala

// function removeNumber(arr, k) {
//   arr.splice(k, 1);
//   return arr;
// }

// console.log(removeNumber([54, 23, 65, 12], 1));

// 8 masala

// function removeDuplicate(arr) {
//   return arr.filter((x, i) => x !== arr[i - 1]);
// }

// console.log(removeDuplicate([12, 43, 23, 54, 12]));
// console.log(removeDuplicate([12, 43, 43, 23, 23, 54, 12, 23]));

// 9 masala

// function threeElements(arr) {
//   let count = {};
//   arr.forEach(x => count[x] = (count[x] || 0) + 1);

//   return Object.keys(count)
//     .filter(x => count[x] >= 3)
//     .map(Number);
// }

// console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));

// 10 masala

// function arrayIndexSum(arr) {
//   return arr.reduce((sum, x, i) => x % 2 === 0 ? sum + i : sum, 0);
// }

// console.log(arrayIndexSum([2, 43, 53, 23, 22, 53, 88, 10]));



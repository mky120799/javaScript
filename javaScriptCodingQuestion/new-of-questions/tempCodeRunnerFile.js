const arr = [1, [2, [3, 4], 5], 6];
// for(let i=0;i<arr.length;i++){console.log(arr[i])}

// console.log(arr.toString())

// console.log(...arr)

function flatArr(arr, depth = 1) {
  let result = [];
  for (let el of arr) {
    if (Array.isArray(el) && depth > 0) {
      return result.push(...arr, depth - 1);
    }
    {
      result.push(el);
    }
  }
  return result;
}

console.log(flatArr(arr, 2));

const arr = [1, [2, [3, 4], 5], 6];


function flatArr(arr, depth = 1) {
  let result = [];
  for (let el of arr) {
    if (Array.isArray(el) && depth > 0) {
      return result.push(...flatArr(arr, depth - 1));
    }
    else
    {
      result.push(el);
    }
  }
  return result;
}

console.log(flatArr(arr, 2));

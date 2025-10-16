const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 25 },
];

// Group by age, and sort names alphabetically for each age
// Expected output: { 25: ["Alice", "Charlie"], 30: ["Bob"] }

function sortByName(users) {
  let acc = {};
  for (let obj of users) {
    if (!acc[obj.age]) {
      acc[obj.age] = [];
    }
    acc[obj.age].push(obj.name);
    acc[obj.age].sort();
  }

  return acc;
}

console.log(sortByName(users));



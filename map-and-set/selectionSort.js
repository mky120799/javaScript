
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 25 },
];

// { 25: ["Alice", "Charlie"], 30: ["Bob"] }




function switchKey(users) {
  let data = {};
  for (let obj of users) {
    if (data[obj.age]) {
      data[obj.age].push(obj.name);
    } else {
      data[obj.age] = [obj.name];
    }
  }

  return data;
}

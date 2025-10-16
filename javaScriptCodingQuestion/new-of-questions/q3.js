const users = [
  { id: 1, name: "Alice", email: "alice@mail.com", age: 25 },
  { id: 2, name: "Bob", email: "bob@mail.com", age: 30 },
];
function destructure() {
    let res =[];
  for (let obj of users) {
    const { name, email } = obj;
    res.push({name :name, email:email})
  }
  return res
}

console.log(destructure(users))
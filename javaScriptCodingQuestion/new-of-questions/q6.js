const users = [
  { name: "Alice", age: 25, score: 90 },
  { name: "Bob", age: 30, score: 85 },
  { name: "Charlie", age: 25, score: 95 },
];


function sorting(users){
      users.sort((a,b)=>{return (a.age - b.age)}).sort((a,b)=>{ return (b.score - a.score) })
      return users
}

console.log(sorting(users))
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 25 },
  { name: "David", age: 30 },
];

// Count how many users there are for each age
// Expected output: { 25: 2, 30: 2 }
console.log(users[0].age)

function countAgeGroup(users){
    return users.reduce((acc,users)=>{
        if(!acc[users.age]){
           acc[users.age]=1;
        }
        else{
           acc[users.age]++;
        }

      return acc;      
    },{})
}

console.log(countAgeGroup(users))
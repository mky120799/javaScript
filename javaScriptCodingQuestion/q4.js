const users = [
  { name: "Alice", age: 25, score: 90 },
  { name: "Bob", age: 30, score: 85 },
  { name: "Charlie", age: 25, score: 95 },
];

// Group by age and get the user with the highest score in each age group
// Expected output: { 25: { name: "Charlie", age: 25, score: 95 }, 30: { name: "Bob", age: 30, score: 85 } }


     function score(users){
          let result = {};
          users.sort((a,b)=> b.score - a.score)
          console.log(users)
          for(let obj of users){
              result[obj.age]=obj
          } 
          return result
     }


    console.log(score(users));
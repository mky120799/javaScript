let advanceObj = Object.assign({firstName:"Rohit",
  school:"Mount Evert",
  Hobbies:"Playing chess",

},{lastName:"Sharma",address:"GorakhPur"})


console.log(advanceObj);



let secondObj = Object.create(advanceObj)

console.log(Object.getPrototypeOf(secondObj))
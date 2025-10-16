person = {
  firstName: "mihlksjfslfj",
  lastName:'Yadav',
  age: 34,
  company: "globallogic",
  state: "Haryana",
  location: "faridabad",
  set fullName(name) {
    this.firstName = name.split(" ")[0];
    this.lastName = name.split(" ")[1];
  }, // ✅ comma added here

  get fullName(){
    return this.firstName + " "+ this.lastName
  }
 

}


const enteries =Object.entries(person)

console.log(enteries)
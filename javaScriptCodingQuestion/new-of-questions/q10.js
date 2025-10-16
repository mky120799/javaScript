function deepClone(obj) {
  // Handle null or non-object types (like numbers, strings, etc.)
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  // Handle Array
  if (Array.isArray(obj)) {
    const copy = [];
    for (let i = 0; i < obj.length; i++) {
      copy[i] = deepClone(obj[i]);
    }
    return copy;
  }

  // Handle Object
  const copy = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      copy[key] = deepClone(obj[key]);
    }
  }
  return copy;
}


const user = {
  name: "Alice",
  address: {
    city: "NYC",
    zip: 10001
  },
  hobbies: ["reading", "coding"]
};

const clonedUser = deepClone(user);
console.log(clonedUser)
clonedUser.address.city = "LA";
clonedUser.hobbies.push("gaming");

console.log(user.address.city); // "NYC" (original unchanged)
console.log(user.hobbies);      // ["reading", "coding"]
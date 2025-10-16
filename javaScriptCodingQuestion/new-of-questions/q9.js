//debouncing

// 9. Function Debouncing

// Problem:
// Implement a debounce(func, delay) function that ensures func is only called after delay milliseconds of no new calls.

// Concept Tested:
// Closures, timers (setTimeout), event optimization.


let person = {
    name: "Rohit",
    age:45,
    gender:'male'
}


let soundBox = {
    sayHello : function(){
        console.log(`hiii this is ${this.name} and I am ${45} years old`)
    },
    calculate : function(...args){
        let res=0;
        console.log(args)
        for(let num of args){
           res+=num;
        }
        console.log(`this is your result :${res}`)
    }
}


soundBox.sayHello.apply(person)
soundBox.calculate.apply(person,[3,4,5,5]);



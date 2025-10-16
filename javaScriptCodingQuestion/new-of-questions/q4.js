const count = counter();
console.log(count()); // 1
console.log(count()); // 2
console.log(count()); // 3


function counter(){
    let i = 0;
    return () =>{
       return i++;
    }
}
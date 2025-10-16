let person = {
    name:'mithielsh',
    gender:'male',
    [Symbol.iterator](){
        return {
            next(){
                return {value:this.name, 
                done:false,}

            }
        }
    }
}

let fruiteBox = ['apple','orange','banana','strawberry']

console.log([...fruiteBox])
console.log({...person});


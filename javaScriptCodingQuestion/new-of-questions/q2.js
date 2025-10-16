const str = "sswiss";

function uniqueChar(str) {
    let map = new Map()
    for(let char of str){
        if(!map.has(char)){
            map.set(char,1)
        }else{
             map.set(char, map.get(char) + 1);
        }
    }
    return [...map]
}


const arr = uniqueChar(str)

console.log(arr[0][0])
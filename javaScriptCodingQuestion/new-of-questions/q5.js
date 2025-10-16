// fetchUserData(1).then(console.log);
// { id: 1, name: "User 1" }


function fetchUserData(){
    return new Promise((res,rej)=>{
        let id=1;
        setTimeout(()=>{res({ id, user: `user =>${id++}` });},5000)
        
    })
}

 fetchUserData().then((res)=>{console.log(res)})
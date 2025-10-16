

   const nums = [1, 2, 2, 3, 1, 4, 2];


   function frequency(nums){
        return nums.reduce((acc,curr,idx,nums)=>{
              if(!acc[curr]){
                acc[curr]=1;
              }
              else{
                acc[curr]++;
              }
              return acc
        },{})
   }

  console.log(frequency(nums))




//Q2



const countvow=(str)=>{
    let count=0;
      for (const char of str) {
       if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u") {
             count++;
      console.log(char,count);
      }
    
   
    }
 console.log('total no of count is ',count);
}

countvow("indiaaana college");

let str=prompt"indiaaana college";

// let array =[1,2,3,4,5,6];
// array.forEach(array => {
//     console.log(array); 
// });


// let city=['pune','noida','panipat','nagpur','gurgaon','dehradun'];

// city.forEach((city,idx ,array) => {
    
//     console.log(city.toUpperCase(),idx,array);
    
//  });
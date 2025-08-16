// let str= "Mustak panwar";
// let str2 ='Mustak Choudhary'


// console.log(str);

// // to print str length inbuilt property

// str.length;

// console.log(str.length)


// //  to acces the position of character of string

// console.log(str2[0],str[1]);



// //  template literals, it is special string

// let specialstring=` this is the template literal, it also known as special string`;

// console.log(specialstring);


// // to prinnt type of string

// console.log(typeof specialstring);


// // use of specialstring


// let obj ={
//     item: "Pencil",
//     cost:10,

// };

// console.log(" the type of item is" ,obj.item,"and the cost is",obj.cost);


//  let output= ` the  cost of the item is ${obj.item} and the cost of the item is ${obj.cost} rupees`;


//  let output1= ` the  cost of the item is "${obj.item}" and the cost of the item is "${obj.cost}" rupees`;
//  console.log( output);
//  console.log( output1);

//  output= output.toUpperCase();
//  console.log(output);
//   let out2= output1.toUpperCase();
//   console.log(out2);


// //    slice method

// console.log(str.slice(6,13));
// console.log(str2.slice(6));

// //  concatination 
// console.log(str.concat(str2))


// //  replace  in string

// console.log(str2.replace('o','a'))

// //  find character
// console.log(str2.charAt(7))



//  practice question


let fullname = prompt(" enter your full name");

let username = "@"+fullname+ fullname.length ;

console.log(username);
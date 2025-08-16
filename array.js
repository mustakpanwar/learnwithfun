let heros=['thor','loki','ironman','captian marvel','doctor strange'];
let marks=[100,80,80,95,90];
console.log (marks)
console.log(heros)

console.log(marks[2],heros[2])

// update in array

marks[4]=94

console.log( marks)


//  for 

const heros1=['thor','loki','ironman','captian marvel','doctor strange'];

for (let i = 0; i <heros1.length; i++) {
    console.log(heros1[i]);

    
}


// //  for of loop

for (  let el of heros1) {
console.log (el);

}


let cities =['panipat','delhi','california', 'new york','london','nagpur'] 


for (let city of cities) {
    console.log(city);



}




// practice question


let markss=[56,45,34,78,97,70,67,89,67]
let sum=0;

for (const mark of markss) {

    sum = sum+mark;
    
}
let avg=sum/markss.length;
console.log(sum);

console.log(`average marks of the class = ${avg}`);



let price=[250,645,300,900,50]


let idx=0;

for( let val of price) {
   
    let offer= val/10;
    price[idx]=price[idx]-offer;
    console.log(`val after offer  = ${price[idx]}`);
    idx++
      
}



for( let i=0; i<price.length;i++){

    let offer=price[i]/10;
    price[i]-=offer;
  
    console.log(`discounted price = ${price[i]}`);
}
console.log(price);



 //array method


let fooditems = ["potato","apple","lichi","mango"];



console.log(fooditems);
fooditems.push("guvava","lemon","bitterguard");

console.log(fooditems);

let deleteditem=fooditems.pop();
console.log(fooditems)

console.log(deleteditem)


let newfood = fooditems.slice(1,3)
console.log(newfood )


let newitems= fooditems.toString();
console.log(newitems);


let food = newfood.concat(deleteditem, fooditems);
console.log(food);
fooditems.unshift("papaya");

let val = fooditems.shift();


//splice change original array

let array =[1,2,3,4,5,6,7,8,9];

array.splice(2,2,45,34,35);
array.splice(2,2,3,4)
array.splice(4,1)


//  practice questions


let comp = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix","Tesla"];


comp.shift();  // delete from start

comp.splice(1,1,"Ola");
comp.push("Amazon");



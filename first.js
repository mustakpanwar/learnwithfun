a1=30;
console.log(a1);
console.log(" i love javascript")
console.log(" welcome to my world");
let age=24;
price=93.5;
const name1="mustak";
isfollow=false;
console.log(name1);
console.log(age);
console.log(price);
console.log(isfollow);
age+=5;

price =price+3;

console.log(age);
console.log(price);

const student ={
    fullname : "deepanshu bjaj",
    age:24,
    cgpa :6.3,
    rollno:56,
    passingYear :2024,
    isPass : false,
};
//student["fullname"]='preeti bhardwaj';
student["age"]=student['age']+4;
console.log(student.rollno);

console.log(student.age);

console.log(student.fullname);

console.log(student.cgpa);

console.log(student.passingYear);

const product={
    name1 :"Ball pan",
    rating :4,
    isdeal: true,
    price: 275,
    offer :"5%" ,
}

console.log(product);



const profile ={
    pName : "shradha khapra",
    isfollow : false,
    posts :195,
    follower :"569k",
    following :4,
    id:"shradhakhapra",
    info1 : "Enterprenuer",
    bio : "Apna College / Ex-Microsoft/DRDO",
    thinking :" To educate someone is the highest previlage"

}

console.log(profile)

// conditional statement 



let mode ="darrk";
let color;


if (mode=== "dark") {
    color= "black";
}
else{
    color="grey"
}

console.log(color);

let x=10;
let y=5;
let z= true;
let z2=false;

let xx;

if (x==y) 
  {  xx= true ;}

else{
    xx= false;
}
console.log(xx);



// ternary operator

 let result= x>y ? "true":"false";
    console.log(result);
  //switch statement

  const exr= 'banana';
switch (exr) {
    case 'apple':
        console.log("apple is 32 r");
        break;
    case 'banana':
        console.log("banana is 12 in dozens");
        break;   

    default:
        console.log("no match");
        break;
        
}


alert(" I love you Preeti Bhardwaj");


let love= prompt(" enter your love");
console.log(love)



let x3 =prompt('enter no');
if (x3%5==0) {
    console.log(x3,"completly divide by 5");
}
else{
    console.log(x3," not completly divide by 5");
}


let x4 =prompt("enter no of student");
let grade;
if (x4>=80&&x4<=100) {
    grade ="A";
} 
else if (x4>=70&&x4<=79) {
    grade="b";
}
else if (x4>=60&&x4<=69) {
    grade="c";
}
else if (x4>=50&&x4<=59) {
    grade="d";
}
else if (x4>=1&&x4<=50){
    grade="Fail";
}

console.log(" the grade of the student",grade);
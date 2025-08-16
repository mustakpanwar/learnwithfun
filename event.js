// console.log("hello from Mustak Panwar");

// let btn1=document.querySelector("#btn1");
// console.log(btn1);
// btn1.onclick=()=>{
//     console.log("button clicked");
//     let a =5;
//     let b=10;
//     let sum=a+b;
//     console.log(sum);
//     }




//     let myfunction=()=>{
//         console.log("hello from function");
//     }
// console.log(btn1);
// let box1=document.querySelector("#box");
// console.log(box1);
// let newBtn = document.createElement("button");
// newBtn.innerHTML="<i>click it</i>";
// console.log(newBtn);
// newBtn.onclick = myfunction; 

// box1.append(myfunction);





// Select the element after which you want to append the function
// let box1 = document.querySelector("#box");

// Create a new button element


// Define the function you want to trigger
// let myfunction = (a,b) => {
//     let sum = 2 + 10;
//     console.log("sum is ",sum);
//     console.log("hello from function");
//     return sum;
// };



// let myFunction = (a, b) => a * b;
// let demo=document.getElementById("demo");
// demo.innerHTML = "The result is: " + myFunction(4, 5);




// let myfunction2 = (a,b) => {
//     let sum = a + b;
//     console.log(sum);
//     console.log("hello from function2");
//     return sum;
// };

// Attach the function to the button's onclick event
// newBtn.onclick = myfunction;
// newBtn.onclick = myfunction2(4,5);



// Append the button to the selected element
// let newBtn = document.createElement("button");
// newBtn.innerHTML = "<i>click it</i>";
// newBtn.addEventListener("click",()=>{
//     console.log("from function 1");
// })
// newBtn.addEventListener("click",()=>{
//     console.log("from function 2");
// })
// newBtn.addEventListener("click",myfunction);

// newBtn.removeEventListener("click",myfunction);





// box1.append(newBtn);


//practice question
let modebtn = document.querySelector("#mode");
console.log(modebtn);

let currMode = "light";
let body =document.querySelector("body");
let mymode=()=>{
    if (currMode=="light"){
        currMode="Dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }
        else{
            currMode="light";
            body.classList.add("light");
            body.classList.remove("dark");
            }
            console.log(currMode);
}

modebtn.addEventListener("click",mymode);




function myFunction() {
    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById("myInput");
    filter = input.value.toUpperCase();
    ul = document.getElementById("myUL");
    li = ul.getElementsByTagName("li");
    for (i = 0; i < li.length; i++) {
        a = li[i].getElementsByTagName("a")[0];
        txtValue = a.textContent || a.innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            li[i].style.display = "";
        } else {
            li[i].style.display = "none";
        }
    }
}


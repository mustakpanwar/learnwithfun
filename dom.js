// let h2 = document.querySelector ("h1") 
// console.log(h2.innerText )
// h2.innerText=h2.innerText+" from Mustak";
// let ma= document.querySelectorAll ("fruit2");
// console.log(fruit2);

// fruit2.innerText="mango"

// let divs= document.querySelectorAll (".box");
// console.log(divs);

// divs[1].innerText="mango"
// let idx=1 ;
// for(div of divs){
//     div.innerText=`Mango ${idx}`
//     idx++;
// }
let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id)

let nameatr =div.getAttribute("Maruti");
div.innerText="Suzuki"
console.log(nameatr);


let para1 =document.querySelector("p");
para1.innerText="Hello world";
console.log(para1.setAttribute("class","newclass"));


div.style.backgroundColor = "yellow";
div.style.fontSize ="15vh";
div.style.color ="";
div.style.border="5px" ;

let Btn=document.createElement("button");
Btn.innerText="Suzuki";
Btn.style.color="red";
Btn.style.backgroundColor="blue";
Btn.style.marginTop="25px";
Btn.style.height="25px";
Btn.style.width="100px";
console.log (Btn);

div.before(Btn);
div.after(Btn);


let newHead = document.createElement("h1");
newHead.innerHTML="<i>Hello! World</i>";
console.log(newHead);

let Head=document.querySelector("h1");
Head.style.visibility="hidden";

let body=document.querySelector("body").prepend(newHead);

let newBtn = document.createElement("button");
newBtn.innerHTML="<i>click it</i>";
console.log(newBtn);
document.querySelector("body").prepend(newBtn);

let para = document.querySelector(".content");
console.log(para);
// para.setAttribute("class","newclass");
para.classList.add("newclass");
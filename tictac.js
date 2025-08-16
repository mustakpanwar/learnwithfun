console.log('Mustak Panwar');

// let gameh = document.querySelector("#gameh");
// console.log(gameh.innerText);


let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#Reset-btn");

let turnO = true; // playerO, playerX
// let array=["Guvava","Apple","Mango"];
// console.log(array);
// console.log(array[0]);


let winPatterns=[["0","1","2"],
            ["3","4","5"],
            ["6","7","8"],
            ["0","3","6"],
            ["1","4","7"],
            ["2","5","8"],
            ["0","4","8"],
            ["2","4","6"]];

// console.log(winPatterns);

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO===true){
        box.innerText="O";
        turnO=false;
        box.disabled=true;
    }else{
        box.innerText="X";
        turnO=true;
        box.disabled=true;
    }
    checkWinner();
    });

});

let checkWinner=()=>{
    for (let pattern of winPatterns) {
        
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
      

        if(pos1 !=""&& pos2!=""&& pos3!="")
        {if(pos1===pos2&&pos2===pos3){
            console.log("winner");
            
           // alert(`Player ${pos1} wins`);
        }
        }
        
    }

}
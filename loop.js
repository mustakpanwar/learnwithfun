
for (const key in student) {
    
    console.log(key,"=",student[key]);
}

//odd number print

for (let i = 0; i <=100; i++) {
    if (i%2!=0) {
        console.log(i);
    }
    
}



// guessing game no 

let gamenum = 25;
let userno =prompt('guess the no');
while (gamenum != userno) {
    userno= prompt('guess again');
}

console.log(' congratulatons, you achieved the goal');
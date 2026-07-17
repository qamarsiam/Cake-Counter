let noo= document.getElementById("n-o");
let pS=document.getElementById("p-s");


let count = 0;

function increment() {
    count+=1;
    noo.textContent = count;
    console.log(count);
   
}
function save() {
    let saveCount = count + " - " ;
    pS.textContent +=saveCount;

    noo.textContent = 0;
    count = 0;
}
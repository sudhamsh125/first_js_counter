const decreasebtn=document.getElementById("decreasebtn");
const reset=document.getElementById("resetbtn");
const increase=document.getElementById("increasebtn");
const number=document.getElementById("number");
let count=0;
decreasebtn.onclick=function(){
    count--;
    number.textContent=count;
    
}
increasebtn.onclick=function(){
    count++;
    number.textContent=count;
    
}
resetbtn.onclick=function(){
    count=1;
    number.textContent=count;
    
}
    

let istatus = document.querySelector("h2");
let btn = document.querySelector("#button");
let count=0;

btn.addEventListener("click",function(){
    if(count ==0){
        istatus.innerHTML="is Friend now";
        istatus.style.color = "green";
        btn.innerHTML = "Remove Friend";
        count = 1;
    }
    else{
        istatus.innerHTML="is a Stranger";
        istatus.style.color = "red";
        btn.innerHTML = "Add Friend";
        count = 0;
    }
});
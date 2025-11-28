const inputBox= document.getElementById('input-box')
const listContainer=document.getElementById('list-container')

function addTask(){
    
    if(inputBox.value===''){
        alert("you have to write something")
    }
    else{
        let li=document.createElement("li")
        li.innerHTML=inputBox.value;
        listContainer.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML='\u00d7'; //叉叉
        li.appendChild(span)
    }
    inputBox.value=null;
}

listContainer.addEventListener("click",
        function(event){
                if(event.target.tagName==="LI")
                {
                    event.target.classList.toggle("checked")
                }
                else if (event.target.tagName==="SPAN"){
                    event.target.parentElement.remove();
                }
        }, false)
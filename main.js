let input = document.getElementById("input");
let box = document.getElementById("box");
let letTodo = [];

function addText() {
   let inputValues = input.value;
   letTodo.push(inputValues);
   
   if(inputValues === ""){
    alert("Бир соз салыныз");
    li.classList.remove
   }
   showTodo();
};
function showTodo(){
    let li = document.createElement("li")
    li.textContent = letTodo[letTodo.length - 1];
    li.classList.add("li")
    box.appendChild(li);
    input.value = "";
};


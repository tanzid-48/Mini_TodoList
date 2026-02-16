let input = document.getElementById("todoInput");
// console.log(input);
let button = document.getElementById("addBtn");
// console.log(button);
let list = document.getElementById("todoList");

// Add button click event

button.addEventListener("click", function() {

    let taskText = input.value;

    if(taskText === "") return;


// Create new li

let li = document.createElement("li");
li.innerText = taskText;

// Toggle done class on click 
 li.addEventListener("click", function() {
        li.classList.toggle("done");
    });

    // Create delete button

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";

    delBtn.addEventListener("click", function() {
        li.remove();
    });

      li.appendChild(delBtn);     //delete button to li
      
        list.appendChild(li);  

       input.value = "";  //clear input

 });

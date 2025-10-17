const addButton = document.getElementById("addTaskBtn");
const deleteButton = document.getElementById("btnDelete");
const filterButton = document.getElementById("btnFilter");

const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("tableBody");

function addTask(){
    const task = taskInput.value;
    const date = dateInput.value;    
    if (task === "" || date === ""){
        alert("Please enter both task and date.");
        return;
    }

    //ROW 
    const row = document.createElement("tr");
    //CELL VALUE
    const taskCell = document.createElement("td");
    row.appendChild(taskCell);
    taskCell.textContent = task;

    const dataCell = document.createElement("td");
    row.appendChild(dataCell);
    dataCell.textContent = date;

    const statusCell = document.createElement("td");
    row.appendChild(statusCell);
    statusCell.textContent = "Incomplete";
    statusCell.classList.add("statusCell");

    const actionCell = document.createElement("td");
    row.appendChild(actionCell);
    const actionCb = document.createElement("input");
    actionCb.setAttribute("type", "checkbox");
    actionCell.appendChild(actionCb);

    actionCb.addEventListener("change", function(){
        if (this.checked){
            statusCell.textContent = "Complete";
            row.style.textDecoration = "line-through";
            row.style.color = "green";
        }
        else{
            statusCell.textContent = "Incomplete";
            row.style.textDecoration = "none";
            row.style.color = "black";
        }
    })

    taskList.appendChild(row);
}

function deleteTask(){
    while(taskList.firstChild){
        taskList.removeChild(taskList.firstChild);
    }
}

function filterTask(){
    const filterKeyword = taskInput.value.toUpperCase();
    const rows = taskList.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++){
        const row = rows[i];

        const taskCell = row.cells[0];
        if (taskCell){
            const taskText = taskCell.textContent || taskCell.innerText;
            if (taskText.toUpperCase().indexOf(filterKeyword) > -1){
                row.style.display = "";                
            }
            else{
                row.style.display = "none";
            }
        }
    }
}

addButton.addEventListener("click", addTask);
deleteButton.addEventListener("click", deleteTask);
filterButton.addEventListener("click", filterTask);
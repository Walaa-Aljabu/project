let taskInp = document.getElementById('task')
let addBtn = document.getElementById('btn')
let taskList= document.getElementById('taskList')
let emptyImg = document.querySelector('.empty')
let taskContainer=document.querySelector('.task-container')


function EmptyState(){
        if(taskList.children.length === 0){
            emptyImg.style.display='block'
        }else{
            emptyImg.style.display='none'
        }
}
function saveData() {
  let tasks = []                       
  let items = taskList.querySelectorAll("li") 

  for (let i = 0; i < items.length; i++) {
    let li = items[i]
    let task = {
      text: li.querySelector("span").textContent,
      completed: li.querySelector(".checkbox").checked
    }
    tasks.push(task)  
  }

  localStorage.setItem("tasks", JSON.stringify(tasks)) 
}

function showData(){
    let savedTasks = localStorage.getItem("tasks")

    if (!savedTasks) {
      savedTasks = []
    } else {
      savedTasks = JSON.parse(savedTasks)
    }

    for (let i = 0; i < savedTasks.length; i++) {
     let task = savedTasks[i]
    addTask(task.text, task.completed, false)
  }

  EmptyState()
}

function addTask(eventOrText,completed=false){
    let taskText
    if (typeof eventOrText === "object" && eventOrText.preventDefault) {
        eventOrText.preventDefault();
        taskText = taskInp.value.trim();
    } else {
        taskText = eventOrText.trim();
    }

    if (!taskText) {
        return;
    }
    const li = document.createElement('li')
    li.innerHTML=`
        <input type="checkbox" class="checkbox"/>
        <span></span>
         <div class="actions">
            <button class="edit-btn">
                <i class="fa-solid fa-pen"></i>
            </button>
            <button class="delete-btn">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `
    li.querySelector('span').textContent = taskText;
    taskList.appendChild(li);
    taskInp.value ='';

    
    
    li.querySelector('.delete-btn').addEventListener('click',function(){
      li.remove()
      console.log(li)
      if(taskList.children.length === 0){
        localStorage.clear()
      }
      EmptyState()
      saveData()
   })

    const checkbox= li.querySelector('.checkbox')
    const editBtn= li.querySelector('.edit-btn')
    li.querySelector('.edit-btn').onclick=function(){
        if(!checkbox.checked){
             taskInp.value = li.querySelector('span').textContent
             li.remove()
             saveData()
        }
    }



    checkbox.checked = completed;
    if (completed) {
        editBtn.disabled = true;
        editBtn.style.opacity = '0.5';
        editBtn.style.cursor = 'not-allowed';
        li.querySelector('span').classList.add('line-through');
    }

    checkbox.onclick = function(){
    if (this.checked) {
        // When checkbox is checked
        editBtn.disabled = true;
        editBtn.style.opacity = '0.5';
        editBtn.style.cursor = 'not-allowed';
        editBtn.classList.remove('hover-effect'); // Remove any hover class if exists
       li.querySelector('span').classList.add('line-through'); // Correct class name
    } else {
        // When checkbox is unchecked (return to normal state)
        editBtn.disabled = false;
        editBtn.style.opacity = '1';
        editBtn.style.cursor = 'pointer';
        li.querySelector('span').classList.remove('line-through');
     }
     saveData()
    }
    
    
    
    if (eventOrText instanceof Event) {
        taskInp.value = ''; // فضي الإدخال بعد الإدخال اليدوي
    }
    saveData()
    EmptyState()
}


addBtn.addEventListener("click",addTask)
taskInp.addEventListener('keypress',(e)=>{
 if(e.key==='Enter'){
     e.preventDefault()
     addTask()
    }
})

showData()
EmptyState()






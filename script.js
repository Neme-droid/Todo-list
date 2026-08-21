document.querySelector('#push').onclick = () => {
    const placeholder = document.querySelector('.par');
    const tasks = document.querySelector('.newtask input');
    const taskitems = document.querySelector('.taskitems');
    if (tasks.value == ''){
        alert('Enter in your Task');
        return;
    }
    
    
    const task = document.createElement('div');
    task.classList.add('task');

    const taskText = document.createElement('span');
    taskText.classList.add('taskText');
    taskText.textContent = tasks.value;

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('deleteBtn');
    deleteBtn.innerHTML = '<i class="fa fa-trash" aria-hidden="true"></i>'

    task.appendChild(taskText);
    task.appendChild(deleteBtn);
    
    taskitems.appendChild(task);

    const del = document.querySelectorAll('.deleteBtn');
     for(i=0; i<del.length; i++){
        del[i].onclick = (e) => {
     e.currentTarget.parentNode.remove();
     if(taskitems.children.length === 0){
        placeholder.style.display = 'block';
        }
     }
    }
    
    if (taskitems.children.length > 0){
        placeholder.style.display = 'none';}
        

    tasks.value = '';

}
    
//     if (tasks.value === '' || tasks.value.length == 0) 
//         {alert('Enter your Task')}
//         else{
//         placeholder.style.display = 'none';
//         taskitems.innerHTML += `<div class="taskItem">
//         <span class="task">${tasks.value}</span>
//         <button class="delete"><i class="fa fa-trash" aria-hidden="true"></i></button>
//         </div>`;}
    
//     const taskitem = document.querySelectorAll('.delete');
//     for(i=0; i<taskitem.length; i++){
//     taskitem[i].onclick = (e) => {
//         e.currentTarget.parentNode.remove();
//     }
// }
    
//     tasks.value ="";
// }




// taskitem[i].onclick = function (e) {
// e.currentTarget.parentNode.remove();
// }


// taskitem.forEach(e => {
//     e.onclick = r => {
//         r.target.closest('.taskItem').remove();
//     };
// });
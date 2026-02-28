// inside DOMContentLoaded
const currentUser = localStorage.getItem('currentUser');
const currentUsername = localStorage.getItem('currentUsername'); // username entered at login

if (currentUser && document.getElementById('taskList')) {
    const users = JSON.parse(localStorage.getItem('users'));
    const taskList = document.getElementById('taskList');
    const newTaskInput = document.getElementById('newTask');

    document.getElementById('welcomeMsg').textContent = `Hello, ${currentUsername}!`;

    function renderTasks() {
        taskList.innerHTML = '';
        const now = Date.now();
        users[currentUser].tasks = users[currentUser].tasks.filter(task => {
            if (task.completed && task.timestamp && now - task.timestamp > 30*60*1000) return false;
            return true;
        });

        users[currentUser].tasks.forEach((taskObj, index) => {
            const li = document.createElement('li');
            const taskText = document.createElement('span');
            taskText.textContent = taskObj.text;
            if (taskObj.completed) {
                taskText.style.textDecoration = 'line-through';
                taskText.style.color = 'gray';
            }

            taskText.addEventListener('click', () => {
                if(!taskObj.completed){
                    taskObj.completed = true;
                    taskObj.timestamp = Date.now();
                    localStorage.setItem('users', JSON.stringify(users));
                    renderTasks();
                }
            });

            const del = document.createElement('button');
            del.innerHTML = '&times;';
            del.onclick = () => {
                users[currentUser].tasks.splice(index,1);
                localStorage.setItem('users', JSON.stringify(users));
                renderTasks();
            }

            li.style.display='flex';
            li.style.justifyContent='space-between';
            li.style.alignItems='center';

            li.appendChild(taskText);
            li.appendChild(del);
            taskList.appendChild(li);
        });

        localStorage.setItem('users', JSON.stringify(users));
    }

    renderTasks();

    newTaskInput.addEventListener('keypress', function(e){
        if(e.key==='Enter'){
            e.preventDefault();
            const task = newTaskInput.value.trim();
            if(task){
                users[currentUser].tasks.push({text:task, completed:false, timestamp:null});
                localStorage.setItem('users', JSON.stringify(users));
                newTaskInput.value='';
                renderTasks();
            }
        }
    });

    document.getElementById('profileBtn').addEventListener('click',()=>window.location.href='profile.html');
    document.getElementById('logoutBtn').addEventListener('click',()=>{
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentUsername');
        window.location.href='index.html';
    });

    setInterval(renderTasks,60000);

} else if(!currentUser && document.getElementById('taskList')){
    window.location.href='index.html';
}
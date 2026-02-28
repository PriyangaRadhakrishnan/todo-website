document.addEventListener('DOMContentLoaded', ()=>{
    const currentUser = localStorage.getItem('currentUser');
    const currentUsername = localStorage.getItem('currentUsername'); // username entered at login

    if(!currentUser){
        window.location.href='index.html';
    } else {
        const users = JSON.parse(localStorage.getItem('users'));

        // Display username from login
        document.getElementById('userName').textContent = currentUsername;
        document.getElementById('userEmail').textContent = currentUser;
        document.getElementById('taskCount').textContent = users[currentUser].tasks.length;

        document.getElementById('goDashboardBtn').addEventListener('click',()=>window.location.href='dashboard.html');
        document.getElementById('logoutBtn').addEventListener('click',()=>{
            localStorage.removeItem('currentUser');
            localStorage.removeItem('currentUsername');
            window.location.href='index.html';
        });
    }
});
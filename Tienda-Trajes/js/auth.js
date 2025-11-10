function logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'login.html';
    }
}

function loadUserInfo() {
    const username = sessionStorage.getItem('currentUser');
    const userRole = sessionStorage.getItem('userRole');
    
    if (username && userRole) {
        const userElements = document.querySelectorAll('#currentUserName, .user-name');
        const roleElements = document.querySelectorAll('#currentUserRole, .user-role');
        
        userElements.forEach(element => {
            if (element) {
                element.textContent = username.charAt(0).toUpperCase() + username.slice(1);
            }
        });
        
        roleElements.forEach(element => {
            if (element) {
                element.textContent = userRole;
            }
        });
    } else {
        window.location.href = 'login.html';
    }
}

function checkAuth() {
    const currentPage = window.location.pathname;
    if (currentPage.includes('login.html')) return;
    
    const username = sessionStorage.getItem('currentUser');
    if (!username) {
        window.location.href = 'login.html';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadUserInfo();
});
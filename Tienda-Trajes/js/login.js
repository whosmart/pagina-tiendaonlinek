
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ login.js cargado correctamente');
    
    const loginForm = document.querySelector('.login-form');
    console.log('✅ Formulario encontrado:', loginForm);
    
   
    const validUsers = {
        'Keneth Guzman': 'nacatamal',
        'Francisca Davila': 'vigoron'
    };
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('🎯 Formulario enviado');
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        console.log('📝 Usuario ingresado:', username);
        console.log('🔐 Contraseña ingresada:', password);
        console.log('👥 Usuarios válidos:', validUsers);
        

        if (validUsers[username] && validUsers[username] === password) {
            console.log('✅ Credenciales VÁLIDAS');
            sessionStorage.setItem('currentUser', username);
            sessionStorage.setItem('userRole', username === 'Keneth Guzman' ? 'Administrador' : 'Vendedor');
            
            console.log('💾 SessionStorage guardado:', {
                user: sessionStorage.getItem('currentUser'),
                role: sessionStorage.getItem('userRole')
            });
            
            console.log('🔄 Redirigiendo a dashboard...');
            window.location.href = 'dashboard.html';
        } else {
            console.log('❌ Credenciales INVÁLIDAS');
            alert('❌ Usuario o contraseña incorrectos.\n\nUsuarios válidos:\n• keneth / nacatamal\n• martina / vigoron');
        }
    });
});
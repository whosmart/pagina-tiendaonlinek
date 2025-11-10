class NotificationSystem {
    constructor() {
        this.container = null;
        this.init();
    }

    init() {
        this.container = document.createElement('div');
        this.container.className = 'notification-container';
        document.body.appendChild(this.container);
    }
    showNotification(type, title, message, autoClose = true) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        notification.innerHTML = `
            <button class="notification-close">&times;</button>
            <div class="notification-header">
                ${this.getIcon(type)} ${title}
            </div>
            <div class="notification-message">${message}</div>
        `;

        this.container.appendChild(notification);
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.closeNotification(notification);
        });
        if (autoClose) {
            setTimeout(() => {
                this.closeNotification(notification);
            }, 5000);
        }

        return notification;
    }

    getIcon(type) {
        const icons = {
            'warning': '⚠️',
            'danger': '🚨',
            'success': '✅',
            'info': 'ℹ️'
        };
        return icons[type] || '📢';
    }

    closeNotification(notification) {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    checkOverdueRentals() {
        const today = new Date();
        const overdueRentals = [
            { id: 'A00107', cliente: 'Carlos Rodríguez', traje: 'La Gigantona', fechaDevolucion: '2024-11-18', diasAtraso: 1 },
            { id: 'A00105', cliente: 'Juan Pérez', traje: 'Traje de Charro', fechaDevolucion: '2024-11-16', diasAtraso: 3 }
        ];

        overdueRentals.forEach(rental => {
            this.showNotification(
                'danger',
                'Alquiler Vencido ⚠️',
                `El traje "${rental.traje}" alquilado por ${rental.cliente} está ${rental.diasAtraso} día(s) vencido. ID: ${rental.id}`,
                false // No cerrar automáticamente
            );
        });
        const upcomingRentals = [
            { id: 'A00108', cliente: 'Ana Martínez', traje: 'El Güegüense', fechaDevolucion: '2024-11-20', diasRestantes: 2 }
        ];

        upcomingRentals.forEach(rental => {
            this.showNotification(
                'warning',
                'Alquiler Por Vencer 📅',
                `El traje "${rental.traje}" debe ser devuelto en ${rental.diasRestantes} día(s) por ${rental.cliente}. ID: ${rental.id}`
            );
        });
    }
}

const notificationSystem = new NotificationSystem();
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('dashboard.html') || 
        window.location.pathname.includes('alquileres.html')) {
        setTimeout(() => {
            notificationSystem.checkOverdueRentals();
        }, 2000);
    }
});
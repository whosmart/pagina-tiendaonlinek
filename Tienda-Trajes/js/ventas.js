// Gestión de Ventas - Precios directos en Córdobas
function actualizarPrecioVenta() {
    const trajeSelect = document.getElementById('trajeVenta');
    const precioUnitario = document.getElementById('precioUnitario');
    const selectedOption = trajeSelect.options[trajeSelect.selectedIndex];
    
    if (selectedOption.value) {
        const precio = parseInt(selectedOption.dataset.precio);
        precioUnitario.value = `C$ ${precio.toLocaleString()}`;
        calcularTotalVenta();
    } else {
        precioUnitario.value = 'C$ 0';
        calcularTotalVenta();
    }
}

function calcularTotalVenta() {
    const trajeSelect = document.getElementById('trajeVenta');
    const cantidad = parseInt(document.getElementById('cantidadVenta').value) || 0;
    const totalVenta = document.getElementById('totalVenta');
    
    const selectedOption = trajeSelect.options[trajeSelect.selectedIndex];
    if (selectedOption.value && cantidad > 0) {
        const precio = parseInt(selectedOption.dataset.precio);
        const total = precio * cantidad;
        totalVenta.value = `C$ ${total.toLocaleString()}`;
    } else {
        totalVenta.value = 'C$ 0';
    }
}
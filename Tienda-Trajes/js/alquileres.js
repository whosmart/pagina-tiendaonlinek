function actualizarPrecioAlquiler() {
    const trajeSelect = document.getElementById('trajeAlquiler');
    const precioDia = document.getElementById('precioDia');
    const selectedOption = trajeSelect.options[trajeSelect.selectedIndex];
    
    if (selectedOption.value) {
        const precio = parseInt(selectedOption.dataset.precio);
        precioDia.value = `C$ ${precio.toLocaleString()}`;
        calcularTotalAlquiler();
    } else {
        precioDia.value = 'C$ 0';
        calcularTotalAlquiler();
    }
}

function calcularTotalAlquiler() {
    const trajeSelect = document.getElementById('trajeAlquiler');
    const dias = parseInt(document.getElementById('diasAlquiler').value) || 0;
    const totalAlquiler = document.getElementById('totalAlquiler');
    
    const selectedOption = trajeSelect.options[trajeSelect.selectedIndex];
    if (selectedOption.value && dias > 0) {
        const precioDia = parseInt(selectedOption.dataset.precio);
        const total = precioDia * dias;
        totalAlquiler.value = `C$ ${total.toLocaleString()}`;
        
        const deposito = document.getElementById('deposito');
        const precioVenta = priceManager.getSalePrice(selectedOption.value);
        deposito.value = `C$ ${Math.round(precioVenta * 0.5).toLocaleString()}`;
    } else {
        totalAlquiler.value = 'C$ 0';
    }
}
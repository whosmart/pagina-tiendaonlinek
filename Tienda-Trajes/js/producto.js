function showAddProductForm() {
    document.getElementById('addProductForm').style.display = 'block';
}

function hideAddProductForm() {
    document.getElementById('addProductForm').style.display = 'none';
}

function filterByRegion(region) {
    const regions = document.querySelectorAll('.region-category');
    const regionTitle = document.getElementById('regionTitle');
    
    regions.forEach(reg => {
        if (region === 'todos' || reg.dataset.region === region) {
            reg.style.display = 'block';
        } else {
            reg.style.display = 'none';
        }
    });
    
    const regionNames = {
        'todos': '🌎 Todos los Trajes Folclóricos de Nicaragua',
        'pacífico': '🌋 Trajes de la Región Pacífico',
        'norte': '🏔️ Trajes de la Región Norte', 
        'central': '🌄 Trajes de la Región Central',
        'caribe': '🌊 Trajes de la Región Caribe'
    };
    
    if (regionTitle) {
        regionTitle.textContent = regionNames[region];
    }
}

function addProduct(event) {
    event.preventDefault();
    alert('Traje agregado exitosamente al catálogo');
    hideAddProductForm();
    event.target.reset();
}
document.addEventListener('DOMContentLoaded', function() {
});
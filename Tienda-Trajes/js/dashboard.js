function viewRegion(region) {
    console.log('Navegando a región:', region);
    
    const regionPages = {
        'pacífico': 'region-pacifico.html',
        'norte': 'region-norte.html', 
        'central': 'region-central.html',
        'caribe': 'region-caribe.html'
    };
    
    if (regionPages[region]) {
        window.location.href = regionPages[region];
    } else {
        window.location.href = 'productos.html';
    }
}

function loadStats() {
    const stats = {
        totalTrajes: 89,
        disponiblesPacifico: 18,
        ocupadosPacifico: 5,
        disponiblesNorte: 8, 
        ocupadosNorte: 2,
        disponiblesCentral: 12,
        ocupadosCentral: 4,
        disponiblesCaribe: 6,
        ocupadosCaribe: 3
    };
    
    document.getElementById('total-trajes').textContent = stats.totalTrajes;
    
    console.log('Estadísticas cargadas:', stats);
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard inicializado');
    loadStats();
    document.querySelectorAll('.region-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const regionCard = this.closest('.region-card');
            if (regionCard.classList.contains('pacifico')) viewRegion('pacífico');
            if (regionCard.classList.contains('norte')) viewRegion('norte');
            if (regionCard.classList.contains('central')) viewRegion('central');
            if (regionCard.classList.contains('caribe')) viewRegion('caribe');
        });
    });
});
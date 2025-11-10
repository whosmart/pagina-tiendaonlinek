class PriceManager {
    constructor() {
        this.currencySymbol = 'C$';
        this.prices = {
            // Región Pacífico
            'gueguense': 12500,
            'gigantona': 14800,
            'indita-pacifico': 8500,
            'vaquita': 7200,
            'adelita': 6800,
            
            // Región Norte
            'indio-matagalpa': 7500,
            'indita-nortena': 6200,
            
            // Región Central
            'mestiza-chontales': 7000,
            'hiteras': 8200,
            'vaquero-central': 6500,
            'campesina-juigalpa': 5800,
            
            // Región Caribe
            'palo-mayo': 9800,
            'garifuna': 11200,
            'miskitu': 9200,
            'rama': 8800,
            'rey-palo-mayo': 13200
        };

        this.rentalPrices = {
            'gueguense': 350,
            'gigantona': 600,
            'indita-pacifico': 500,
            'vaquita': 550,
            'adelita': 360,
            'indio-matagalpa': 450,
            'indita-nortena': 560,
            'mestiza-chontales': 300,
            'hiteras': 500,
            'vaquero-central': 1200,
            'campesina-juigalpa': 450,
            'palo-mayo': 350,
            'garifuna': 550,
            'miskitu': 360,
            'rama': 450,
            'palo-mayo': 500
        };
    }

    formatPrice(amount) {
        return `${this.currencySymbol} ${amount.toLocaleString()}`;
    }

    getSalePrice(trajeId) {
        return this.prices[trajeId] || 0;
    }
    getRentalPrice(trajeId) {
        return this.rentalPrices[trajeId] || 0;
    }
}

const priceManager = new PriceManager();
// Configuration RASMA - LIENS DIRECTS SIMPLES
module.exports = {
    // Configuration WhatsApp - LIEN DIRECT wa.me
    whatsapp: {
        number: '2130552453965', // Numéro du vendeur sans le +
        url: 'https://wa.me/',
        description: 'Envoi direct via wa.me'
    },
    
    // Configuration Telegram - LIEN DIRECT t.me
    telegram: {
        username: 'RasmaBot', // Username du bot sans le @
        url: 'https://t.me/',
        description: 'Envoi direct via t.me'
    },
    
    // Configuration générale
    general: {
        brandName: 'RASMA',
        vendorNumber: '+2130552453965', // Numéro du vendeur principal
        supportEmail: 'support@rasma.com',
        website: 'https://rasma.com'
    },
    
    // Configuration des produits
    products: {
        men: [
            { id: 1, name: "T-shirt", price: 1000 },
            { id: 2, name: "Chemise Élégante", price: 1000 },
            { id: 3, name: "Jean", price: 1000 },
            { id: 4, name: "Veste cuir", price: 1000 },
            { id: 5, name: "Pull", price: 1000 },
            { id: 6, name: "Costume", price: 1000 }
        ],
        women: [
            { id: 7, name: "Robe", price: 1000 },
            { id: 8, name: "Jlaba", price: 1000 },
            { id: 9, name: "Jupe", price: 1000 },
            { id: 10, name: "Manteau", price: 1000 },
            { id: 11, name: "Roba", price: 1000 },
            { id: 12, name: "Ensemble de Sport", price: 1000 }
        ]
    },
    
    // Configuration des wilayas
    wilayas: [
        "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra",
        "Béchar", "Blida", "Bouira", "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret",
        "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Sétif", "Saïda", "Skikda",
        "Sidi Bel Abbès", "Annaba", "Guelma", "Constantine", "Médéa", "Mostaganem",
        "M'Sila", "Mascara", "Ouargla", "Oran", "El Bayadh", "Illizi", "Bordj Bou Arreridj",
        "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued", "Khenchela",
        "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent",
        "Ghardaïa", "Relizane", "El M'Ghair", "El Meniaa", "Ouled Djellal",
        "Bordj Badji Mokhtar", "Béni Abbès", "Timimoun", "Touggourt", "Djanet",
        "In Salah", "In Guezzam"
    ]
};

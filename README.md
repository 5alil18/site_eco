# 🛍️ RASMA - Boutique de Vêtements avec Liens Directs WhatsApp & Telegram

## 📋 Description
Site e-commerce moderne avec **envoi direct** via **WhatsApp** ET **Telegram** ! **Aucun bot nécessaire** - les commandes s'ouvrent directement dans les applications avec les liens `wa.me` et `t.me`.

## ✨ Fonctionnalités
- 🎨 Interface moderne et responsive
- 👥 Sélection Hommes/Femmes
- 🛒 Panier dynamique
- 📍 Sélection des wilayas algériennes
- 📱 **Envoi direct WhatsApp** via wa.me
- 📲 **Envoi direct Telegram** via t.me
- 🔄 **Choix de plateforme par l'utilisateur**
- ⚡ **Aucun bot nécessaire** - Envoi instantané
- 💼 **Réception directe au VENDEUR** +2130552453965

## 🚀 Installation et Démarrage

### 1. Installation simple
```bash
# Aucune dépendance complexe nécessaire !
npm install
```

### 2. Démarrage du site web
Ouvrez simplement `index.html` dans votre navigateur ou utilisez un serveur local :
```bash
# Avec Python
python -m http.server 8000

# Avec Node.js
npx serve .

# Avec PHP
php -S localhost:8000
```

### 3. C'est tout ! 🎉
**Aucune configuration de bot nécessaire** - le système fonctionne immédiatement !

## 📱 Comment ça fonctionne

### Méthode WhatsApp
- **Lien généré** : `https://wa.me/2130552453965?text=...`
- **Action** : S'ouvre directement dans WhatsApp
- **Avantage** : Aucune configuration nécessaire

### Méthode Telegram
- **Lien généré** : `https://t.me/RasmaBot?text=...`
- **Action** : S'ouvre directement dans Telegram
- **Avantage** : Envoi instantané au bot

## 🛒 Utilisation du Site

### Navigation
- **Bouton Hommes** : Affiche les vêtements pour hommes
- **Bouton Femmes** : Affiche les vêtements pour femmes
- **Icône Panier** : Affiche le contenu du panier

### Ajout au panier
1. Cliquez sur "Ajouter au panier" sur un produit
2. Le produit est ajouté au panier
3. Le compteur du panier se met à jour

### Commande avec envoi direct
1. Remplissez le formulaire (Prénom, Nom, Wilaya)
2. **Choisissez votre plateforme** : WhatsApp ou Telegram
3. Vérifiez les produits et le total
4. Cliquez sur "Valider la commande via [Plateforme]"
5. **La commande s'ouvre automatiquement** dans l'application choisie !

## 🔗 Exemples de liens générés

### WhatsApp
```
https://wa.me/2130552453965?text=🛒%20NOUVELLE%20COMMANDE%20RASMA%20-%20CLIENT%0A%0A👤%20Client:%20Ahmed%20Benali%0A📍%20Wilaya:%20Alger%0A💰%20Total:%202500%20da%0A%0A📦%20Produits:%0A•%20T-shirt%20x1%20=%201000%20da%0A•%20Jean%20x1%20=%201000%20da%0A•%20Pull%20x1%20=%20500%20da
```

### Telegram
```
https://t.me/RasmaBot?text=🛒%20NOUVELLE%20COMMANDE%20RASMA%20-%20CLIENT%0A%0A👤%20Client:%20Ahmed%20Benali%0A📍%20Wilaya:%20Alger%0A💰%20Total:%202500%20da%0A%0A📦%20Produits:%0A•%20T-shirt%20x1%20=%201000%20da%0A•%20Jean%20x1%20=%201000%20da%0A•%20Pull%20x1%20=%20500%20da
```

## 🎯 Avantages de cette méthode

### ✅ **Simplicité**
- Aucun bot à configurer
- Aucun serveur nécessaire
- Fonctionne immédiatement

### ✅ **Fiabilité**
- Liens directs vers les applications
- Pas de problème de connexion bot
- Envoi garanti

### ✅ **Performance**
- Envoi instantané
- Pas de délai de traitement
- Réponse immédiate

### ✅ **Compatibilité**
- Fonctionne sur tous les appareils
- Compatible avec toutes les versions
- Aucune dépendance externe

## 🎨 Personnalisation

### Modifier les produits
Éditez le fichier `config.js` et modifiez l'objet `products` :
```javascript
products: {
    men: [
        {
            id: 1,
            name: "Nom du produit",
            price: 1000
        }
    ]
}
```

### Modifier le numéro du vendeur
Dans `config.js`, changez :
```javascript
whatsapp: {
    number: '2130552453965' // Numéro du vendeur sans le +
},
telegram: {
    username: 'RasmaBot' // Username du bot sans le @
}
```

### Modifier les wilayas
Dans `config.js`, modifiez le tableau `wilayas`.

## 🔧 Structure des fichiers
```
rasma/
├── index.html          # Page principale avec choix de plateforme
├── sifo.css           # Styles CSS
├── sifo.js            # Logique JavaScript + liens directs
├── config.js          # Configuration centralisée
├── package.json       # Dépendances minimales
├── aos/               # Animations
│   ├── aos.css
│   └── aos.js
└── brand.jpg          # Logo de la marque
```

## 📱 Compatibilité
- ✅ Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- ✅ Mobile responsive
- ✅ WhatsApp (toutes versions)
- ✅ Telegram (toutes versions)
- ✅ Aucune dépendance Node.js

## 🚨 Dépannage

### Liens ne s'ouvrent pas
1. Vérifiez que WhatsApp/Telegram est installé
2. Vérifiez que le numéro/username est correct
3. Assurez-vous que le navigateur autorise les liens externes

### Commandes ne s'envoient pas
1. Vérifiez que le formulaire est bien rempli
2. Vérifiez que le panier n'est pas vide
3. Assurez-vous que la plateforme est sélectionnée

### Erreurs JavaScript
1. Ouvrez la console du navigateur (F12)
2. Vérifiez les erreurs affichées
3. Assurez-vous que tous les fichiers sont bien chargés

## 📞 Support
Pour toute question ou problème :
- **WhatsApp Vendeur** : +2130552453965
- **Telegram** : @RasmaBot
- **Email** : support@rasma.com

## 📄 Licence
MIT License - Libre d'utilisation et de modification

---

**RASMA** - Votre style, notre passion ! 🛍️✨

## 🆕 Nouveautés de la version 4.0
- ✨ **Envoi direct** : Plus besoin de bots !
- 🔗 **Liens wa.me/t.me** : Ouverture automatique dans les applications
- ⚡ **Simplicité maximale** : Aucune configuration complexe
- 📱 **Compatibilité totale** : Fonctionne partout
- 💼 **Réception directe** : Toutes les commandes arrivent au +2130552453965
- 🗑️ **Bots supprimés** : Code nettoyé et simplifié

## 🎯 **IMPORTANT : Méthode Ultra-Simplifiée**
- **WhatsApp** : `https://wa.me/2130552453965?text=...`
- **Telegram** : `https://t.me/RasmaBot?text=...`
- **Aucun bot** : Envoi direct et instantané
- **Configuration** : Aucune configuration nécessaire
- **Démarrage** : Fonctionne immédiatement après installation
- **Code** : Nettoyé et optimisé

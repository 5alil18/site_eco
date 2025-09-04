   const products = {
            men: [
                {
                    id: 1,
                    name: "T-shirt",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 2,
                    name: "Chemise Élégante",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 3,
                    name: "Jean",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 4,
                    name: "Veste cuir",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 5,
                    name: "Pull",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=400&q=80"
                },
                {
                id: 6,
                    name: "Costume",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80"
                }
            ],
            women: [
                {
                    id: 7,
                    name: "Robe",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 8,
                    name: "Jlaba",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 9,
                    name: "Jupe",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 10,
                    name: "Manteau",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 11,
                    name: "Roba",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=400&q=80"
                },
                {
                    id: 12,
                    name: "Ensemble de Sport",
                    price: 1000,
                    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=400&q=80"
                }
            ]
        };

        // Configuration des plateformes de messagerie - LIENS DIRECTS SIMPLES
        const MESSAGING_PLATFORMS = {
            WHATSAPP: {
                name: 'WhatsApp',
                number: '2130552453965', // Numéro du VENDEUR sans le +
                icon: 'fab fa-whatsapp',
                color: '#25D366',
                url: 'https://wa.me/'
            },
            TELEGRAM: {
                name: 'Telegram',
                username: 'RasmaBot', // Username du bot sans le @
                icon: 'fab fa-telegram-plane',
                color: '#0088cc',
                url: 'https://t.me/'
            }
        };

        // Variables globales
        let currentGender = 'men';
        let cart = [];
        let selectedPlatform = 'whatsapp'; // Par défaut

        // Liste des wilayas
        const wilayas = [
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
        ];

        // Fonction de changement de genre
        function switchGender(gender) {
            currentGender = gender;
            
            // Mise à jour de la navbar
            const navbar = document.getElementById('navbar');
            navbar.className = `navbar ${gender}`;
            
            // Mise à jour des boutons
            document.getElementById('menBtn').classList.toggle('active', gender === 'men');
            document.getElementById('womenBtn').classList.toggle('active', gender === 'women');
            
            // Chargement des produits
            loadProducts();
        }

        // Fonction de chargement des produits
        function loadProducts() {
            const grid = document.getElementById('productsGrid');
            const loading = document.getElementById('loading');
            
            loading.style.display = 'block';
            grid.style.display = 'none';
            
            setTimeout(() => {
                grid.innerHTML = '';
                const currentProducts = products[currentGender];
                
                currentProducts.forEach((product, index) => {
                    const productCard = createProductCard(product, index);
                    grid.appendChild(productCard);
                });
                
                loading.style.display = 'none';
                grid.style.display = 'grid';
                
                // Animation des cartes
                const cards = grid.querySelectorAll('.product-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('bounce-in');
                    }, index * 100);
                });
            }, 800);
        }

        // Création d'une carte produit
        function createProductCard(product, index) {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price} da</p>
                <button class="add-to-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    <i class="fas fa-shopping-cart"></i> Ajouter au panier
                </button>
            `;
            
            return card;
        }

        // Ajout au panier
        function addToCart(id, name, price) {
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }
            
            updateCartCount();
            displayCartItems();
            updateOrderTotal();
            showNotification(`${name} ajouté au panier !`);
        }

        // Mise à jour du compteur du panier
        function updateCartCount() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cartCount').textContent = totalItems;
        }

        // Affichage des notifications
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: #4CAF50;
                color: white;
                padding: 1rem 2rem;
                border-radius: 10px;
                z-index: 1001;
                animation: slideInRight 0.3s ease-out;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 2000);
        }

        // Affichage du panier
        function showCart() {
            if (cart.length === 0) {
                showNotification('Votre panier est vide !');
                return;
            }
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const message = `Panier: ${cart.length} article(s) - Total: ${total} da`;
            showNotification(message);
        }

        // Fonction pour changer la plateforme de messagerie
        function changeMessagingPlatform(platform) {
            selectedPlatform = platform;
            
            // Mise à jour visuelle des boutons
            document.querySelectorAll('.platform-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            document.getElementById(`${platform}Btn`).classList.add('active');
            
            // Mise à jour de l'icône et du texte du bouton de commande
            const submitBtn = document.querySelector('.submit-order');
            const platformInfo = MESSAGING_PLATFORMS[platform.toUpperCase()];
            
            submitBtn.innerHTML = `
                <i class="${platformInfo.icon}"></i> 
                Valider la commande via ${platformInfo.name}
            `;
            submitBtn.style.backgroundColor = platformInfo.color;
            
            showNotification(`Plateforme changée vers ${platformInfo.name} !`);
        }

        // Fonction pour envoyer la commande via les liens directs (wa.me/t.me) - MÉTHODE SIMPLE
        function sendOrderToPlatform(orderData) {
            const { firstName, lastName, wilaya, cart, total } = orderData;
            
            // Formatage du message pour le VENDEUR
            const cartItems = cart.map(item => 
                `• ${item.name} x${item.quantity} = ${item.price * item.quantity} da`
            ).join('\n');
            
            const message = `🛒 NOUVELLE COMMANDE RASMA - CLIENT

👤 Client: ${firstName} ${lastName}
📍 Wilaya: ${wilaya}
💰 Total: ${total} da

📦 Produits:
${cartItems}

🕐 Date: ${new Date().toLocaleString('fr-FR')}

📞 Contact client: ${firstName} ${lastName}
📍 Localisation: ${wilaya}

⚠️ ACTION REQUISE: Traiter cette commande et contacter le client`;

            const platformInfo = MESSAGING_PLATFORMS[selectedPlatform.toUpperCase()];
            
            if (selectedPlatform === 'whatsapp') {
                // Envoi via WhatsApp avec lien direct wa.me
                const encodedMessage = encodeURIComponent(message);
                const whatsappUrl = `${platformInfo.url}${platformInfo.number}?text=${encodedMessage}`;
                
                // Créer un lien cliquable et l'ouvrir
                const link = document.createElement('a');
                link.href = whatsappUrl;
                link.target = '_blank';
                link.click();
                
                showNotification(`Commande envoyée au VENDEUR via ${platformInfo.name} !`);
            } else if (selectedPlatform === 'telegram') {
                // Envoi via Telegram avec lien direct t.me
                const encodedMessage = encodeURIComponent(message);
                const telegramUrl = `${platformInfo.url}${platformInfo.username}?text=${encodedMessage}`;
                
                // Créer un lien cliquable et l'ouvrir
                const link = document.createElement('a');
                link.href = telegramUrl;
                link.target = '_blank';
                link.click();
                
                showNotification(`Commande envoyée au VENDEUR via ${platformInfo.name} !`);
            }
        }

        // Affichage des articles du panier
        function displayCartItems() {
            const cartItemsEl = document.getElementById('cartItems');
            if (!cartItemsEl) return;
            
            if (cart.length === 0) {
                cartItemsEl.innerHTML = '<p style="color: #6b7280; text-align: center; margin: 1rem 0;">Votre panier est vide</p>';
                return;
            }
            
            cartItemsEl.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-qty">Quantité: ${item.quantity}</div>
                    </div>
                    <div class="cart-item-price">${item.price * item.quantity} da</div>
                </div>
            `).join('');
        }

        // Mise à jour du total
        function updateOrderTotal() {
            const totalEl = document.getElementById('totalPrice');
            if (!totalEl) return;
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            totalEl.textContent = String(total);
        }

        // Gestion des événements du formulaire
        function bindOrderFormEvents() {
            const form = document.getElementById('orderForm');
            const clearCartBtn = document.getElementById('clearCart');

            // Remplir la liste des wilayas
            const wilayaSelect = document.getElementById('wilaya');
            if (wilayaSelect) {
                wilayaSelect.innerHTML = '<option value="">-- Choisir une wilaya --</option>';
                wilayas.forEach(w => {
                    wilayaSelect.innerHTML += `<option value="${w}">${w}</option>`;
                });
            }

            // Bouton vider le panier
            if (clearCartBtn) {
                clearCartBtn.addEventListener('click', () => {
                    cart.length = 0;
                    updateCartCount();
                    displayCartItems();
                    updateOrderTotal();
                    showNotification('Panier vidé !');
                });
            }

            // Soumission du formulaire
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    if (cart.length === 0) {
                        showNotification('Votre panier est vide !');
                        return;
                    }
                    
                    const firstName = document.getElementById('firstName').value.trim();
                    const lastName = document.getElementById('lastName').value.trim();
                    const wilaya = document.getElementById('wilaya').value;

                    if (!firstName || !lastName || !wilaya) {
                        showNotification('Veuillez remplir tous les champs.');
                        return;
                    }

                    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                    
                    // Préparation des données de commande
                    const orderData = {
                        firstName,
                        lastName,
                        wilaya,
                        cart: [...cart],
                        total
                    };

                    // Envoi au VENDEUR via les liens directs
                    sendOrderToPlatform(orderData);

                    // Réinitialisation du formulaire et du panier
                    form.reset();
                    cart.length = 0;
                    updateCartCount();
                    displayCartItems();
                    updateOrderTotal();
                });
            }
        }

        // Initialisation
        document.addEventListener('DOMContentLoaded', () => {
            loadProducts();
            
            // Effet de scroll sur la navbar
            window.addEventListener('scroll', () => {
                const navbar = document.getElementById('navbar');
                const logoImgWrapper = document.querySelector('.logo-img-wrapper');
                
                if (window.scrollY > 100) {
                    navbar.style.background = currentGender === 'men' 
                        ? 'rgba(102, 126, 234, 0.95)' 
                        : 'rgba(255, 107, 157, 0.95)';
                } else {
                    navbar.style.background = currentGender === 'men' 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                        : 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)';
                }

                // Effet de rotation subtil sur le logo
                if (logoImgWrapper) {
                    const rotation = Math.min(1.5, window.scrollY / 150);
                    logoImgWrapper.style.transform = `rotate(${rotation}deg)`;
                }
            });

            // Animation d'entrée du logo
            const logo = document.querySelector('.logo');
            if (logo) {
                logo.style.opacity = '0';
                logo.style.transform = 'translateY(-6px)';
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        logo.style.transition = 'opacity 600ms ease, transform 600ms ease';
                        logo.style.opacity = '1';
                        logo.style.transform = 'translateY(0)';
                    }, 100);
                });
            }

            // Initialisation du formulaire de commande
            bindOrderFormEvents();
            
            // Initialiser la plateforme par défaut
            changeMessagingPlatform('whatsapp');
        });

        // Ajout des animations CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            .platform-btn {
                padding: 10px 20px;
                margin: 0 10px;
                border: 2px solid #ddd;
                border-radius: 25px;
                background: white;
                color: #333;
                cursor: pointer;
                transition: all 0.3s ease;
                font-weight: 500;
            }
            
            .platform-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }
            
            .platform-btn.active {
                border-color: #4CAF50;
                background: #4CAF50;
                color: white;
            }
            
            .platform-btn i {
                margin-right: 8px;
            }
        `;
        document.head.appendChild(style);


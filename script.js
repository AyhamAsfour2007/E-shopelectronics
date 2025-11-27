document.addEventListener('DOMContentLoaded', () => {
    // بيانات المنتجات
    const products = [
        {
            id: 1,
            name: "منفذ شاحن USB-C",
            description: "منفذ شاحن USB-C عالي السرعة مع دعم الشحن السريع للأجهزة الحديثة.",
            price: 25,
            image: "https://via.placeholder.com/300x200?text=USB-C+Charger",
            category: "شواحن"
        },
        {
            id: 2,
            name: "محول HDMI إلى VGA",
            description: "محول HDMI إلى VGA لربط الأجهزة الحديثة بالشاشات القديمة.",
            price: 40,
            image: "https://via.placeholder.com/300x200?text=HDMI+to+VGA",
            category: "محولات"
        },
        {
            id: 3,
            name: "كابل بيانات USB",
            description: "كابل بيانات USB عالي الجودة مع نقل بيانات سريع وشحن فعال.",
            price: 15,
            image: "https://via.placeholder.com/300x200?text=USB+Cable",
            category: "كابلات"
        },
        {
            id: 4,
            name: "منفذ شاحن لاسلكي",
            description: "منفذ شاحن لاسلكي مع تصميم أنيق وشحن سريع للأجهزة المتوافقة.",
            price: 60,
            image: "https://via.placeholder.com/300x200?text=Wireless+Charger",
            category: "شواحن"
        }
    ];

    // سلة التسوق
    let cart = [];

    // حفظ/تحميل السلة من localStorage
    function saveCart() {
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (e) { /* لو localStorage مقفل أو ممتلئ، نتجاهل */ }
    }

    function loadCart() {
        try {
            const raw = localStorage.getItem('cart');
            if (raw) cart = JSON.parse(raw);
        } catch (e) { cart = []; }
    }

    // حمل السلة عند بدء التطبيق
    loadCart();

    // عناصر DOM
    const productsGrid = document.getElementById('productsGrid');
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeModal = document.getElementById('closeModal');
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const cartCount = document.querySelector('.cart-count');

    // عرض المنتجات
    function displayProducts() {
        productsGrid.innerHTML = '';

        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <p class="product-price">${product.price} شيكل </p>
                    <div class="quantity-selector">
                        <button class="quantity-btn minus" data-id="${product.id}">-</button>
                        <input type="number" class="quantity-input" data-id="${product.id}" value="1" min="1">
                        <button class="quantity-btn plus" data-id="${product.id}">+</button>
                    </div>
                    <button class="add-to-cart" data-id="${product.id}">إضافة إلى السلة</button>
                </div>
            `;
            productsGrid.appendChild(productCard);
        });

        // إضافة مستمعي الأحداث للأزرار
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });

        document.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', increaseQuantity);
        });

        document.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', decreaseQuantity);
        });
    }

    // زيادة الكمية
    function increaseQuantity(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        const input = document.querySelector(`.quantity-input[data-id="${productId}"]`);
        input.value = parseInt(input.value) + 1;
    }

    // تقليل الكمية
    function decreaseQuantity(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        const input = document.querySelector(`.quantity-input[data-id="${productId}"]`);
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    }

    // إضافة إلى السلة
    function addToCart(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        const product = products.find(p => p.id === productId);
        const quantityInput = document.querySelector(`.quantity-input[data-id="${productId}"]`);
        const quantity = parseInt(quantityInput.value);

        // التحقق مما إذا كان المنتج موجودًا بالفعل في السلة
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }

        updateCart();
        alert(`تم إضافة ${quantity} من ${product.name} إلى السلة`);
    }

    // تحديث السلة
    function updateCart() {
        // تحديث عدد العناصر في السلة
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;

        // تحديث عرض السلة
        cartItems.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = '<p>السلة فارغة</p>';
        } else {
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.style.display = 'flex';
                cartItem.style.justifyContent = 'space-between';
                cartItem.style.marginBottom = '10px';
                cartItem.style.paddingBottom = '10px';
                cartItem.style.borderBottom = '1px solid #eee';

                cartItem.innerHTML = `
                    <div>
                        <h4>${item.name}</h4>
                        <p>${item.price} شيكل × ${item.quantity}</p>
                    </div>
                    <div>
                        <p>${itemTotal} شيكل</p>
                        <button class="remove-item" data-id="${item.id}" style="background: none; border: none; color: red; cursor: pointer;">إزالة</button>
                    </div>
                `;

                cartItems.appendChild(cartItem);
            });

            // إضافة مستمعي الأحداث لأزرار الإزالة
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', removeFromCart);
            });
        }

        totalAmount.textContent = total;
        // حفظ التغيير
        saveCart();
    }

    // إزالة من السلة
    function removeFromCart(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }

    // إتمام الشراء
    function checkout() {
        if (cart.length === 0) {
            alert('السلة فارغة. أضف بعض المنتجات أولاً.');
            return;
        }

        // هنا يمكنك إضافة منطق الدفع
        alert('سيتم توجيهك إلى صفحة الدفع قريباً');
        // window.location.href = 'checkout.html';
    }

    // طلب عبر واتساب
    function orderViaWhatsApp() {
        if (cart.length === 0) {
            alert('السلة فارغة. أضف بعض المنتجات أولاً.');
            return;
        }

        let message = 'مرحباً، أريد طلب المنتجات التالية:\n';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            message += `- ${item.name} (${item.quantity} × ${item.price} شيكل) = ${itemTotal} شيكل\n`;
        });

        message += `\nالمجموع الكلي: ${total} شيكل`;

        // ترميز الرسالة للرابط
        const encodedMessage = encodeURIComponent(message);

        // افتح واتساب مع الرسالة (رقم موحّد)
        window.open(`https://wa.me/0598000890?text=${encodedMessage}`, '_blank');
    }

    // إضافة مستمعي الأحداث
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'flex';
    });

    // غلق المودال عند النقر خارج المحتوى
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.style.display = 'none';
    });

    // غلق المودال بالـ Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') cartModal.style.display = 'none';
    });

    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    checkoutBtn.addEventListener('click', checkout);
    whatsappBtn.addEventListener('click', orderViaWhatsApp);

    // تهيئة الموقع
    displayProducts();
    updateCart();
});

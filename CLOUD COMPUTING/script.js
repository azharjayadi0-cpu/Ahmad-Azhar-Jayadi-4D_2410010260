// Database Produk yang Diperbanyak
const products = [
    // Steam Wallet
    { id: 1, game: "Steam", name: "IDR 12.000", price: 13500 },
    { id: 2, game: "Steam", name: "IDR 45.000", price: 47000 },
    { id: 3, game: "Steam", name: "IDR 120.000", price: 122000 },
    
    // HoYoverse (Genshin Impact)
    { id: 4, game: "Genshin Impact", name: "60 Genesis Crystals", price: 15000 },
    { id: 5, game: "Genshin Impact", name: "300+30 Genesis Crystals", price: 75000 },
    { id: 6, game: "Genshin Impact", name: "1098 Genesis Crystals", price: 240000 },
    { id: 7, game: "Genshin Impact", name: "Blessing of the Welkin Moon", price: 75000 },
    
    // Valorant
    { id: 8, game: "Valorant", name: "125 VP", price: 15000 },
    { id: 9, game: "Valorant", name: "420 VP", price: 50000 },
    { id: 10, game: "Valorant", name: "1375 VP", price: 150000 },
    
    // Roblox
    { id: 11, game: "Roblox", name: "80 Robux", price: 16000 },
    { id: 12, game: "Roblox", name: "400 Robux", price: 78000 },
    { id: 13, game: "Roblox", name: "800 Robux", price: 155000 }
];

let cart = [];

// Format angka ke Rupiah
const formatRupiah = (angka) => {
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

// Render Produk ke HTML
function renderProducts() {
    const productList = document.getElementById('product-list');
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="game-tag">${product.game}</div>
            <h4>${product.name}</h4>
            <p class="price">Rp ${formatRupiah(product.price)}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Tambah</button>
        `;
        productList.appendChild(card);
    });
}

// Tambah ke Keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    updateCartUI();
    
    // Animasi tombol keranjang
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.style.transform = 'scale(1.1)';
    setTimeout(() => cartBtn.style.transform = 'scale(1) translateY(-2px)', 200);
}

// Perbarui Tampilan Keranjang
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Keranjang Anda masih kosong.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.qty;
            count += item.qty;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <div>
                        <span style="font-size:0.8rem; color:#7f8c8d;">${item.game}</span><br>
                        <strong>${item.name}</strong><br>
                        Rp ${formatRupiah(item.price)} x ${item.qty}
                    </div>
                    <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#e74c3c; cursor:pointer; font-weight:bold;">Hapus</button>
                </div>
            `;
        });
    }

    cartCount.innerText = count;
    cartTotal.innerText = formatRupiah(total);
}

// Hapus dari Keranjang
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Buka/Tutup Modal
function toggleModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

// Lanjut ke Pembayaran
function proceedToCheckout() {
    if (cart.length === 0) {
        alert("Pilih produk terlebih dahulu!");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('checkout-total').innerText = formatRupiah(total);
    
    toggleModal('cartModal');
    toggleModal('checkoutModal');
}

// Proses Pembayaran
function processPayment(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const submitBtn = event.target.querySelector('button[type="submit"]');
    
    submitBtn.innerText = "Memproses Transaksi...";
    submitBtn.style.opacity = "0.7";
    
    // Simulasi loading ke server
    setTimeout(() => {
        alert(`Transaksi Berhasil!\n\nPesanan untuk ID/Username: ${username} sedang diproses. Detail tagihan telah dikirim ke email Anda.`);
        
        cart = [];
        updateCartUI();
        toggleModal('checkoutModal');
        event.target.reset();
        
        submitBtn.innerText = "Bayar Sekarang";
        submitBtn.style.opacity = "1";
    }, 2000);
}

// Jalankan render saat halaman selesai dimuat
window.onload = renderProducts;
// Data produk investasi
const products = [
    {
        id: 1,
        name: 'Deposito Berjangka',
        roi: '5% p.a.',
        description: 'Investasi aman dengan bunga tetap.',
        price: 1000000
    },
    {
        id: 2,
        name: 'Reksa Dana Pasar Uang',
        roi: '6.5% p.a.',
        description: 'Likuiditas tinggi, cocok untuk jangka pendek.',
        price: 500000
    },
    {
        id: 3,
        name: 'Obligasi Negara',
        roi: '7% p.a.',
        description: 'Dukung pembangunan negara dengan imbal hasil menarik.',
        price: 2000000
    },
    {
        id: 4,
        name: 'Saham Blue Chip',
        roi: '12% p.a.*',
        description: 'Potensi capital gain jangka panjang.',
        price: 1500000
    }
];

// Inisialisasi saldo (contoh)
let balance = 10000000; // Rp 10.000.000

// Elemen DOM
const balanceEl = document.getElementById('balance');
const topupInput = document.getElementById('topup-amount');
const topupBtn = document.getElementById('topup-btn');
const productsGrid = document.getElementById('products-grid');

// Format mata uang Rupiah
function formatRupiah(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

// Update tampilan saldo
function updateBalanceDisplay() {
    balanceEl.textContent = formatRupiah(balance);
}

// Fungsi top-up saldo
function topUpSaldo() {
    const amount = parseInt(topupInput.value);
    if (isNaN(amount) || amount < 10000) {
        alert('Masukkan nominal minimal Rp 10.000');
        return;
    }
    balance += amount;
    updateBalanceDisplay();
    alert(`Berhasil menambah saldo sebesar ${formatRupiah(amount)}. Saldo sekarang: ${formatRupiah(balance)}`);
    topupInput.value = '';
}

// Fungsi beli produk
function buyProduct(product) {
    if (balance >= product.price) {
        balance -= product.price;
        updateBalanceDisplay();
        alert(`Anda telah membeli produk "${product.name}" seharga ${formatRupiah(product.price)}. Sisa saldo: ${formatRupiah(balance)}`);
    } else {
        alert(`Saldo tidak mencukupi untuk membeli produk ini. Saldo Anda: ${formatRupiah(balance)}`);
    }
}

// Render produk ke grid
function renderProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p class="roi">${product.roi}</p>
            <p class="description">${product.description}</p>
            <p class="price">${formatRupiah(product.price)}</p>
            <button class="btn btn-buy" data-id="${product.id}">Beli Sekarang</button>
        `;

        const buyBtn = card.querySelector('.btn-buy');
        buyBtn.addEventListener('click', () => buyProduct(product));

        productsGrid.appendChild(card);
    });
}

// Event listener untuk top-up
topupBtn.addEventListener('click', topUpSaldo);

// Inisialisasi
updateBalanceDisplay();
renderProducts();
const search = document.querySelector('header input[type="search"]');
const filter = document.querySelector('#filter');
const products = document.querySelectorAll('.products article');

function showProducts() {
    const query = search.value.trim().toLowerCase();

    for (const product of products) {
        const name = product.querySelector('h3').textContent.toLowerCase();

        const matches = filter.value === 'all' ||
            product.dataset.category === filter.value;

        product.hidden = !matches || !name.includes(query);
    }
}

if (filter) {
    filter.onchange = showProducts;
    search.oninput = showProducts;
    showProducts();
}
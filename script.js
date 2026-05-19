document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.search-bar input');
    const searchBar = document.querySelector('.search-bar');
    
    // Header search focus effect
    if (searchInput && searchBar) {
        searchInput.addEventListener('focus', () => {
            searchBar.style.borderColor = 'var(--accent)';
        });
        
        searchInput.addEventListener('blur', () => {
            searchBar.style.borderColor = 'var(--primary)';
        });
    }

    // Product Card interaction
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', () => {
            const productName = card.querySelector('.product-name').innerText;
            // In a real app this would route to a product page
            console.log(`Product Clicked: ${productName}`);
        });
    });
});

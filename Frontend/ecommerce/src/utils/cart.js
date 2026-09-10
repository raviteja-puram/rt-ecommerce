export const getCart = () => {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
};

export const addToCart = (product) => {

    const cart = getCart();

    const existingProduct = cart.find(
        (item) => item.id === product.id
    );

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart(cart);
};

export const increaseQuantity = (id) => {
    const cart = getCart();

    const product = cart.find(item => item.id === id)

    if(product){
        if (product.quantity < Number("Available")) {
            product.quantity += 1;
        }
    }
    saveCart(cart);
};

export const decreaseQuantity = (id) =>{
    let cart = getCart();
    const product = cart.find(item => item.id ===id)

   if (product) {
        if (product.quantity > 1) {
            product.quantity--;
        } else {
            const updatedCart = cart.filter(item => item.id !== id);
            saveCart(updatedCart);
            return;
        }
    }

     saveCart(cart);
};

export const removeFromCart = (id) => {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== id);
    saveCart(updatedCart);
}
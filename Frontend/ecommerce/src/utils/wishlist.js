
export const getWishlist = () => {
    const wishlist = localStorage.getItem("wishlist");
    return wishlist ? JSON.parse(wishlist) : [];
};

export const saveWishlist = (wishlist) => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    window.dispatchEvent(new Event("wishlistUpdated"));
};

export const addToWishlist = (product) => {

    const wishlist = getWishlist();

    const existingProduct = wishlist.find(
        (item) => item.id === product.id
    );

    if (existingProduct) {
       return;
    } else {
        wishlist.push(product);
    }

    saveWishlist(wishlist);
};

export const removeFromWishlist = (id) => {
    const wishlist = getWishlist();
    const updatedWishlist = wishlist.filter(item => item.id !== id);
    saveWishlist(updatedWishlist);
}

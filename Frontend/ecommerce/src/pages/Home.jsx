import './Home.css';

import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";

function Home({ searchTerm }) {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortOption, setSortOption] = useState("default");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    // Fetch products with automatic retry
    const fetchProducts = async () => {
        setLoading(true);
        setError(false);

        const maxAttempts = 5;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                const response = await api.get("products/", {
                    timeout: 20000
                });

                setProducts(response.data);
                setLoading(false);
                return;

            } catch (error) {
                console.error(`Product fetch attempt ${attempt} failed:`, error);

                if (attempt < maxAttempts) {
                    await new Promise(resolve => setTimeout(resolve, 5000));
                }
            }
        }

        setLoading(false);
        setError(true);
    };

    // Fetch categories with automatic retry
    const fetchCategories = async () => {
        const maxAttempts = 5;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                const response = await api.get("categories/", {
                    timeout: 20000
                });

                setCategories(response.data);
                return;

            } catch (error) {
                console.error(`Category fetch attempt ${attempt} failed:`, error);

                if (attempt < maxAttempts) {
                    await new Promise(resolve => setTimeout(resolve, 5000));
                }
            }
        }
    };

    const filteredProducts = products.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(
                (searchTerm || "").toLowerCase()
            );

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortOption === "price-low") {
            return Number(a.price) - Number(b.price);
        }

        if (sortOption === "price-high") {
            return Number(b.price) - Number(a.price);
        }

        if (sortOption === "name-az") {
            return a.name.localeCompare(b.name);
        }

        if (sortOption === "name-za") {
            return b.name.localeCompare(a.name);
        }

        return 0;
    });

    return (
        <>
            <Hero />

            <div className="home">
                <h2>Products</h2>

                <div className="category-buttons">
                    <button
                        onClick={() => setSelectedCategory("All")}
                    >
                        All
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.name)}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                <div className="sort-container">
                    <label>Sort By: </label>

                    <select
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="default">Default</option>
                        <option value="price-low">Price: Low → High</option>
                        <option value="price-high">Price: High → Low</option>
                        <option value="name-az">Name: A → Z</option>
                        <option value="name-za">Name: Z → A</option>
                    </select>
                </div>

                <div className="product-style">

                    {loading ? (
                        <h2>Loading products... Please wait.</h2>
                    ) : error ? (
                        <h2>Unable to load products. Please try again later.</h2>
                    ) : filteredProducts.length === 0 ? (
                        <h2>No products Found</h2>
                    ) : (
                        sortedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))
                    )}

                </div>
            </div>
        </>
    );
}

export default Home;
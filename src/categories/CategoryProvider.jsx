import { useEffect, useState } from "react";
import { fetchData } from "../util/api";
import { CategoryContext } from "./useCategories";

export default function CategoryProvider({ children }) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadCategories() {
            try {
                const data = await fetchData(`/categories`);
                setCategories(data);
            } catch(err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadCategories();
    }, []);

    if (loading) return <p>Henter kategorier...</p>;
    if (error) return <p>{error}</p>;

    return (
        <CategoryContext.Provider value={{ categories }}>
            {children}
        </CategoryContext.Provider>
    );
}
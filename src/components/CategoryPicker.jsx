import { useEffect, useState } from "react";
import { fetchData } from "../util/api";

function CategoryPicker({ selected, onChange }) {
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

    function toggle(id) {
        const newList = selected.includes(id) ? selected.filter((selectedId) => selectedId !== id) : [...selected, id];
        onChange(newList);
    }

    return (
        <div>
            <p>Vælg kategorier</p>
            {categories.map((category) => (
                <label key={category.id}>
                    <input type="checkbox" checked={selected.includes(category.id)} onChange={() => toggle(category.id)} />
                    {category.name}
                </label>
            ))}
        </div>
    );
}

export default CategoryPicker;
import { useCategories } from "./useCategories";
import styles from "../shared/forms.module.css";

function CategoryPicker({ selected, onChange }) {
    const { categories } = useCategories();

    function toggle(id) {
        const newList = selected.includes(id) ? selected.filter((selectedId) => selectedId !== id) : [...selected, id];
        onChange(newList);
    }

    return (
        <div>
            <p>Vælg kategorier</p>
            <div className={styles.choices}>
                {categories.map((category) => (
                    <label key={category.id}>
                        <input type="checkbox" checked={selected.includes(category.id)} onChange={() => toggle(category.id)} />
                        {category.name}
                    </label>
                ))}
            </div>
        </div>
    );
}

export default CategoryPicker;
import styles from "./CategoryBadge.module.css";

const shapes = {
    "Hulsten": styles.hulsten,
    "Pæne sten": styles.paeneSten,
    "Slå-smut-sten": styles.slaaSmutSten,
    "Flintesten": styles.flintesten,
    "Havglas": styles.havglas,
    "Kvarts": styles.kvarts,
    "Fossiler": styles.fossiler,
    "Andet": styles.andet,
};

function CategoryBadge({ name }) {
    const shape = shapes[name] ?? styles.andet;
    return <span className={`${styles.badge} ${shape}`}>{name}</span>;
}

export default CategoryBadge;
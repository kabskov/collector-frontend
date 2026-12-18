import { Link } from "react-router";
import { useCategories } from "../categories/useCategories";
import { formatDate } from "../util/formatDate";
import CategoryBadge from "../categories/CategoryBadge";
import styles from "./FindCard.module.css";

function FindCard({ find }) {
    const { categories } = useCategories();

    const addDefaultImage = (event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = "/placeholder.jpg";
    }

    return (
        <Link to={String(find.findId)} className={styles.card}>
            <img
                src={find.photoURL}
                alt="Billede af et stenfund"
                onError={addDefaultImage}
                className={styles.image} />
            
            <div className={styles.body}>
                <p className={styles.date}>{formatDate(find.date)}</p>
                <p className={styles.spot}>{find.findSpotName}</p>
                <div className={styles.badges}>
                    {find.categoryIds.map((categoryId) => {
                        const category = categories.find((c) => c.id === categoryId);
                        return category && <CategoryBadge key={categoryId} name={category.name} />;
                    })}
                </div>
            </div>
        </Link>
    );
}

export default FindCard;
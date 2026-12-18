import { Link } from "react-router";
import { useCategories } from "../categories/useCategories";
import { formatDate } from "../util/formatDate";
import { handleImageError } from "../util/imageFallback";
import CategoryBadge from "../categories/CategoryBadge";
import styles from "./FindCard.module.css";
import badgeStyles from "../categories/CategoryBadge.module.css";

function FindCard({ find }) {
    const { categories } = useCategories();

    return (
        <Link to={String(find.findId)} className={styles.card}>
            <img
                src={find.photoURL}
                alt="Billede af et stenfund"
                onError={handleImageError}
                referrerPolicy="no-referrer"
                className={styles.image} />
            
            <div className={styles.body}>
                <p className={styles.date}>{formatDate(find.date)}</p>
                <p className={styles.spot}>{find.findSpotName}</p>
                <div className={badgeStyles.group}>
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
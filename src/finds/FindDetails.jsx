import { Link, useParams } from "react-router";
import { useCategories } from "../categories/useCategories";
import CategoryBadge from "../categories/CategoryBadge";
import { formatDate } from "../util/formatDate";
import styles from "./FindDetails.module.css";
import { useAuth } from "../auth/useAuth";
import { handleImageError } from "../util/imageFallback";
import buttonStyles from "../shared/buttons.module.css";
import badgeStyles from "../categories/CategoryBadge.module.css";

function FindDetails({ find, onDelete }) {
    const { userId } = useAuth();
    const { findId } = useParams();
    const { categories } = useCategories();

    return (
        <article className={styles.details}>
            <img
                src={find.photoURL}
                alt="Billede af et stenfund"
                onError={handleImageError}
                referrerPolicy="no-referrer"
                className={styles.image} />

            <div className={styles.info}>
                <dl className={styles.list}>
                    <div>
                        <dt>Dato</dt>
                        <dd>{formatDate(find.date)}</dd>
                    </div>
                    <div>
                        <dt>Fundsted</dt>
                        <dd>{find.findSpotName}</dd>
                    </div>
                    <div>
                        <dt>Kategorier</dt>
                        <dd className={badgeStyles.group}>
                            {find.categoryIds.map((categoryId) => {
                                const category = categories.find((c) => c.id === categoryId);
                                return category && <CategoryBadge key={categoryId} name={category.name} />;
                            })}
                        </dd>
                    </div>
                    {find.note && (
                        <div>
                            <dt>Note</dt>
                            <dd className={styles.note}>{find.note}</dd>
                        </div>
                    )}
                </dl>

                <div className={buttonStyles.actions}>
                    <Link to={`/users/${userId}/finds/${findId}/edit`} className={buttonStyles.primary}>Redigér fund</Link>
                    <Link to={`/users/${userId}/finds`} className={buttonStyles.secondary}>Tilbage til mine fund</Link>
                    <button onClick={onDelete} className={styles.delete}>Slet fund</button>
                </div>
            </div>
        </article>
    );
}

export default FindDetails;
import { Link, useParams } from "react-router";
import { useCategories } from "../categories/useCategories";
import CategoryBadge from "../categories/CategoryBadge";
import { formatDate } from "../util/formatDate";
import styles from "./FindDetails.module.css";

function FindDetails({ find, onDelete }) {
    const { userId, findId } = useParams();
    const { categories } = useCategories();

    return (
        <article className={styles.details}>
            <img src={find.photoURL} alt="Billede af et stenfund" className={styles.image} />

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
                        <dd className={styles.badges}>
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

                <div className={styles.actions}>
                    <Link to={`/users/${userId}/finds/${findId}/edit`} className={styles.edit}>
                        Redigér fund
                    </Link>
                    <button onClick={onDelete} className={styles.delete}>Slet fund</button>
                </div>
            </div>
        </article>
    );
}

export default FindDetails;
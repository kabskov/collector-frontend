import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { fetchData } from "../util/api";
import FindForm from "../finds/FindForm";
import { useFind } from "../finds/useFind";
import styles from "../shared/forms.module.css";

function EditFindPage() {
    const { userId, findId } = useParams();
    const { find, loading, error } = useFind(userId, findId);
    const navigate = useNavigate();
    const [updateError, setUpdateError] = useState("");

    async function updateFind(updated) {
        try {
            await fetchData(`/users/${userId}/finds/${findId}`, "PATCH", {
                date: updated.date,
                photoURL: updated.photoURL,
                categoryIds: updated.categoryIds,
                note: updated.note,
            });
            navigate(`/users/${userId}/finds/${findId}`);
        } catch (err) {
            setUpdateError(err.message);
        }
    }

    if (loading) return <p>Henter fund...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className={styles.page}>
            <h1>Redigér fund</h1>
            <FindForm initialValues={find} onSubmit={updateFind} />
            {updateError && <p className={styles.error}>{updateError}</p>}
            <Link to={`/users/${userId}/finds/${findId}`} className={styles.link}>Annullér redigering</Link>
        </div>
    );
}

export default EditFindPage;
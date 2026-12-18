import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { fetchData } from "../util/api";
import FindForm from "../finds/FindForm";
import { useFind } from "../finds/useFind";
import styles from "../shared/forms.module.css";
import { useAuth } from "../auth/useAuth";
import ErrorBanner from "../shared/ErrorBanner";
import buttonStyles from "../shared/buttons.module.css"

function EditFindPage() {
    const { userId } = useAuth();
    const { findId } = useParams();
    const { find, loading, error } = useFind(userId, findId);
    const navigate = useNavigate();
    const [updateError, setUpdateError] = useState("");

    async function updateFind(updated) {
        setUpdateError("");

        const keyword = updated.findSpotKeyword.trim();

        const body = {
            date: updated.date,
            photoURL: updated.photoURL,
            categoryIds: updated.categoryIds,
            note: updated.note,
        };
        if (keyword) body.findSpotKeyword = keyword;

        try {
            await fetchData(`/users/${userId}/finds/${findId}`, "PATCH", body);
            navigate(`/users/${userId}/finds/${findId}`);
        } catch (err) {
            if (err.status === 404 && keyword) {
                setUpdateError("Kunne ikke finde fundstedet. Prøv med et andet søgeord.");
            } else {
                setUpdateError(err.message);
            }
        }
    }

    if (loading) return <p>Henter fund...</p>;
    if (error) return <ErrorBanner errorMessage={error} />;

    return (
        <div className={styles.page}>
            <h1>Redigér fund</h1>
            <FindForm initialValues={find} onSubmit={updateFind} apiError={updateError}>
                <Link to={`/users/${userId}/finds/${findId}`} className={buttonStyles.secondary}>
                    Annullér redigering
                </Link>
            </FindForm>
        </div>
    );
}

export default EditFindPage;
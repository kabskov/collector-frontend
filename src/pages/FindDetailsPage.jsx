import { useNavigate, useParams, Link } from "react-router";
import FindDetails from "../finds/FindDetails";
import { useState } from "react";
import { fetchData } from "../util/api";
import { useFind } from "../finds/useFind";
import styles from "../shared/forms.module.css";

function FindDetailsPage() {
    const { userId, findId } = useParams();
    const { find, loading, error } = useFind(userId, findId);
    const [deleteError, setDeleteError] = useState("");
    const navigate = useNavigate();

    async function deleteFind() {
        const confirmDelete = window.confirm("Er du sikker på, at du vil slette fundet? Denne handling kan ikke fortrydes.");
        if (!confirmDelete) return;

        try {
            await fetchData(`/users/${userId}/finds/${findId}`, "DELETE");
            navigate(`/users/${userId}/finds`);
        } catch (err) {
            setDeleteError(err.message);
        }
    }

    if (loading) return <p>Henter fund...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className={styles.page}>
            <FindDetails find={find} onDelete={deleteFind} />
            {deleteError && <p className={styles.error}>{deleteError}</p>}
            <Link to={`/users/${userId}/finds`} className={styles.link}>Tilbage til mine fund</Link>
        </div>
    );
}

export default FindDetailsPage;
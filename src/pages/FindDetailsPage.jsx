import { useNavigate, useParams } from "react-router";
import FindDetails from "../finds/FindDetails";
import { useState } from "react";
import { fetchData } from "../util/api";
import { useFind } from "../finds/useFind";
import styles from "../shared/forms.module.css";
import { useAuth } from "../auth/useAuth";
import ErrorBanner from "../shared/ErrorBanner";

function FindDetailsPage() {
    const { userId } = useAuth();
    const { findId } = useParams();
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
    if (error) return <ErrorBanner errorMessage={error} />;

    return (
        <div className={styles.page}>
            <FindDetails find={find} onDelete={deleteFind} />
            <ErrorBanner errorMessage={deleteError} />
        </div>
    );
}

export default FindDetailsPage;
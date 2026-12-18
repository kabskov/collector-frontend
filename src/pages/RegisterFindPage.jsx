import { useState } from "react";
import FindForm from "../finds/FindForm";
import { useNavigate } from "react-router";
import { fetchData } from "../util/api";
import { useAuth } from "../auth/useAuth";
import styles from "../shared/forms.module.css";

function RegisterFindPage() {
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { userId } = useAuth();

    async function createFind(find) {
        setError("");
        
        try {
            await fetchData("/finds", "POST", find);
            navigate(`/users/${userId}/finds`);
        } catch (err) {
            if (err.status === 404) {
                setError("Kunne ikke finde fundstedet. Prøv med et andet søgeord.");
            } else {
                setError(err.message);
            }
        }
    }

    return (
        <div className={styles.page}>
            <h1>Opret fund</h1>
            <FindForm onSubmit={createFind} apiError={error} />
        </div>
    );
}

export default RegisterFindPage;
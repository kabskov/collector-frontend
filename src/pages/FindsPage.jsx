import FindsList from "../finds/FindsList";
import { useAuth } from "../auth/useAuth";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { fetchData } from "../util/api";
import ErrorBanner from "../shared/ErrorBanner";
import buttonStyles from "../shared/buttons.module.css";
import styles from "./FindsPage.module.css";

function FindsPage() {
    const { userId } = useAuth();
    const [finds, setFinds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadFinds() {
            try {
                const data = await fetchData(`/users/${userId}/finds`);
                setFinds(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadFinds();
    }, [userId]);

    if (loading) return <p>Henter fund...</p>;
    if (error) return <ErrorBanner errorMessage={error} />

    return (
        <>
            <h1>Mine fund</h1>
            {finds.length === 0 ? (
                <div className={styles.empty}>
                    <p>Du har ingen gemte fund.</p>
                    <Link to={`/users/${userId}/new-find`} className={buttonStyles.primary}>
                    Opret dit først fund
                    </Link>
                </div>
            ) : (
                <FindsList finds={finds} />
            )}
        </>
    );
}

export default FindsPage;
import FindsList from "../finds/FindsList";
import { useAuth } from "../auth/useAuth";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { fetchData } from "../util/api";
import ErrorBanner from "../shared/ErrorBanner";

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
                <p>Du har ingen fund endnu. <Link to={`/users/${userId}/new-find`}>Opret dit første fund</Link></p>
            ) : (
                <FindsList finds={finds} />
            )}
        </>
    );
}

export default FindsPage;
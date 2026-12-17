import FindsList from "../finds/FindsList";
import { useAuth } from "../auth/useAuth";
import { useEffect, useState } from "react";
import { fetchData } from "../util/api";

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
    if (error) return <p>{error}</p>;

    return (
        <>
            <h1>Mine fund</h1>
            <FindsList finds={finds} />
        </>
    );
}

export default FindsPage;
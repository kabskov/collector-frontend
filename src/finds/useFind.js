import { useEffect, useState } from "react";
import { fetchData } from "../util/api";

export function useFind(userId, findId) {
    const [find, setFind] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadFind() {
            try {
                const data = await fetchData(`/users/${userId}/finds/${findId}`);
                setFind(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadFind();
    }, [userId, findId]);

    return { find, loading, error };
}
// Henter en liste med brugerens fund og returnerer en mappet visning af FindCards.

import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchData } from "../util/api";
import FindCard from "./FindCard";

function FindsList() {

    const { userId } = useParams();
    const [finds, setFinds] = useState([]);
    const [categories, setCategories] = useState([]);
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

    useEffect(() => {
        async function loadCategories() {
            try {
                const categoryData = await fetchData(`/categories`);
                setCategories(categoryData);
            } catch(err) {
                setError(err.message);
            }
        }
        loadCategories();
    }, [userId]);

    if (loading) return <p>Henter fund...</p>;
    if (error) return <p>{error}</p>;

    return (
        <>
        <div>
            {finds.map((find) => (
                <FindCard key={find.findId} find={find} categories={categories} />
            ))}
        </div>
        </>
    );
}

export default FindsList;
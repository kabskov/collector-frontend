import { useState } from "react";
import { fetchData } from "../util/api";
import { useNavigate, useParams } from "react-router";
import CategoryPicker from "./CategoryPicker";

//Felter, der læses fra state
//Kald til fetchData med POST og indholdet som body

// sti: /finds
// SKAL med: dato skrevet som yyyy-MM-dd, 
// photoURL og mindst en kategori.
// note og findSpotKeyword er valgfrie.
// userId kommer fra token. 
// findId og findSpotName sættes af serveren.

function FindForm() {
    const init = { date: "", photoURL: "", categoryIds: [], note: "", findSpotKeyword: "" };
    const [find, setFind] = useState(init);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { userId } = useParams();

    async function handleSubmit(event) {
        setError("");
        event.preventDefault();

        if (find.categoryIds.length === 0) {
            setError("Et fund skal have mindst en kategori");
            return;
        }

        try {
            await fetchData("/finds", "POST", find);
            navigate(`/users/${userId}/finds`);
        } catch (err) {
            setError(err.message);
        }
    }

    const onChange = (event) => {
        setFind({ ...find, [event.target.id]: event.target.value });
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="date">Dato</label>
                <input type="date" id="date" onChange={onChange} value={find.date} required />
                <label htmlFor="photoURL">Billede</label>
                <input type="url" placeholder="Indsæt URL til billede" id="photoURL" onChange={onChange} value={find.photoURL} required />
                <CategoryPicker selected={find.categoryIds} onChange={(ids) => setFind({ ...find, categoryIds: ids })} />
                <label htmlFor="note">Note</label>
                <textarea placeholder="Her kan du skrive en note" id="note" onChange={onChange} value={find.note} />
                <label htmlFor="findSpotKeyword">Fundsted</label>
                <input type="text" placeholder="Indtast søgeord til fundsted" id="findSpotKeyword" onChange={onChange} value={find.findSpotKeyword} />
                <button type="submit">Gem fund</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    )
}

export default FindForm;
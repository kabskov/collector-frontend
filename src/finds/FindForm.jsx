import { useState } from "react";
import CategoryPicker from "../categories/CategoryPicker";
import styles from "../shared/forms.module.css";
import ErrorBanner from "../shared/ErrorBanner";
import buttonStyles from "../shared/buttons.module.css"

function FindForm({ onSubmit, initialValues, apiError, children }) {
    const init = { date: "", photoURL: "", categoryIds: [], note: "", findSpotKeyword: "" };
    const [find, setFind] = useState(initialValues ? { ...initialValues, findSpotKeyword: "" } : init);
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!find.photoURL.toLowerCase().startsWith("https://")) {
            setError("Billedlinket skal starte med https://");
            return;
        }

        if (find.photoURL.length > 255) {
            setError("Billedlinket er for langt (maks. 255 tegn).");
            return;
        }

        if (find.categoryIds.length === 0) {
            setError("Et fund skal have mindst en kategori!");
            return;
        }

        setError("");
        onSubmit(find);
    }

    const onChange = (event) => {
        setFind({ ...find, [event.target.id]: event.target.value });
    }

    return (
        <div className={styles.card}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label htmlFor="date">Dato</label>
                <input type="date" id="date" onChange={onChange} value={find.date} required />
                <label htmlFor="photoURL">Billede</label>
                <input type="url" placeholder="https://i.imgur.com/..." id="photoURL" aria-describedby="photoURL-hint" onChange={onChange} value={find.photoURL} required />
                <small id="photoURL-hint" className={styles.hint}>
                    Brug et direkte billedlink, f.eks. fra Imgur. Højreklik på billedet og vælg "Kopiér billedadresse". Linket skal starte med "https://" og slutter typisk på .jpg eller .png.
                </small>
                <CategoryPicker selected={find.categoryIds} onChange={(ids) => setFind({ ...find, categoryIds: ids })} />
                <label htmlFor="note">Note</label>
                <textarea placeholder="Her kan du skrive en note" id="note" onChange={onChange} value={find.note} />
                <label htmlFor="findSpotKeyword">Fundsted</label>
                <input
                    type="text"
                    placeholder="Indtast søgeord til fundsted"
                    id="findSpotKeyword"
                    onChange={onChange}
                    value={find.findSpotKeyword}
                    aria-describedby={initialValues ? "findSpot-hint" : undefined}
                />
                {initialValues && (
                    <small id="findSpot-hint" className={styles.hint}>
                        {initialValues.findSpotName
                            ? `Nuværende fundsted: ${initialValues.findSpotName}. Skriv et nyt søgeord for at ændre det.`
                            : "Dette fund har intet fundsted. Skriv et søgeord for at tilføje et."}
                    </small>
                )}
                <div className={buttonStyles.actions}>
                    <button type="submit">Gem fund</button>
                    {children}
                </div>
            </form>
            <ErrorBanner errorMessage={error || apiError} />
        </div>
    );
}

export default FindForm;
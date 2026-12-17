import { Link } from "react-router";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
    return (
        <div className={styles.notFound}>
            <h1>Siden findes ikke</h1>
            <p>Kontrollér adressen, eller gå tilbage til forsiden.</p>
            <Link to="/">Til forsiden</Link>
        </div>
    );
}

export default NotFoundPage;
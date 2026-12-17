import { Link } from "react-router";
import { useAuth } from "../auth/useAuth";
import styles from "./DashboardPage.module.css";

function DashboardPage() {
    const { userId } = useAuth();

    return (
        <>
            <h1 className={styles.title}>Min side</h1>
            <div className={styles.choices}>
                <Link to={`/users/${userId}/finds`} className={styles.choice}>
                    <span className={styles.choiceTitle}>Mine fund</span>
                    <span className={styles.choiceText}>Se alle de sten, du har samlet</span>
                </Link>
                <Link to={`/users/${userId}/new-find`} className={styles.choice}>
                    <span className={styles.choiceTitle}>Opret fund</span>
                    <span className={styles.choiceText}>Tilføj en ny sten til samlingen</span>
                </Link>
            </div>
        </>
    );
}

export default DashboardPage;
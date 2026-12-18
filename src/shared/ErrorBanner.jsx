import styles from "./ErrorBanner.module.css";

function ErrorBanner({ errorMessage }) {
    return (
        errorMessage && (
            <div className={styles.banner} role="alert">
                {errorMessage}
            </div>
        )
    );
}

export default ErrorBanner;
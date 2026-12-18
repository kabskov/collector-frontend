import { Component } from "react";
import { Link } from "react-router";
import ErrorBanner from "./ErrorBanner";
import buttonStyles from "../shared/buttons.module.css"

class ErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return {hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Error: ", error);
        console.error("Component Stack: ", errorInfo.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <ErrorBanner errorMessage={"Åh nej! Der er sket en uventet fejl. Prøv igen, eller gå tilbage til forsiden."} />
                    <Link to="/" className={buttonStyles.secondary}>Til forsiden</Link>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
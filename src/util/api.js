const API_BASE_URL = import.meta.env.VITE_API_URL;

const errorMessages = {
    400: "Der mangler oplysninger, eller de er ugyldige. Tjek felterne og prøv igen.",
    401: "Forkert e-mail eller adgangskode.",
    403: "Hov! Du har ikke adgang til det her!",
    404: "Det, du leder efter, findes ikke.",
    409: "Ups! Der findes allerede en bruger med den e-mail.",
    502: "Stedopslaget fejlede. Prøv igen om lidt.",
};

const defaultMessage = "Hov, noget gik galt! Prøv igen.";
const networkMessage = "Kunne ikke få forbindelse til serveren. Prøv igen senere.";

export async function fetchData(path, method = "GET", body) { // method = "GET" er en default parameter.

    const headers = { Accept: "application/json" };

    const token = localStorage.getItem("jwt");
    if (token) headers.Authorization = `Bearer ${token}`;

    if (body) headers["Content-Type"] = "application/json";

    let res;
    try {
        res = await fetch(`${API_BASE_URL}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        });
    } catch {
        throw new Error(networkMessage);
    }

    if (!res.ok) {
        if (res.status === 401 && token) {
            localStorage.removeItem("jwt");
            localStorage.removeItem("userId");
            window.location.href = "/";
        }
        const error = await res.json().catch(() => ({}));
        console.error("Error: ", error.msg);

        const err = new Error(errorMessages[res.status] ?? defaultMessage);
        err.status = res.status;
        throw err;
    }

    if (res.status === 204) return null;
    return res.json();
}
const API_BASE_URL = "https://katarinakrogh.dk/api/v1";

export async function fetchData(path, method = "GET", body) { // method = "GET" er en default parameter.

    const headers = { Accept: "application/json" };

    const token = localStorage.getItem("jwt");
    if (token) headers.Authorization = `Bearer ${token}`;

    if (body) headers["Content-Type"] = "application/json";

    const res = await fetch(`${API_BASE_URL}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message ?? `Fejl ${res.status}`);
    }

    if (res.status === 204) return null;
    return res.json();
}
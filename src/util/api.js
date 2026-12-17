const API_BASE_URL = import.meta.env.VITE_API_URL;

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
        if (res.status === 401 && token) {
            localStorage.removeItem("jwt");
            localStorage.removeItem("userId");
            window.location.href = "/";
        }
        const error = await res.json().catch(() => ({}));
        throw new Error(error.msg ?? `Fejl ${res.status}`);
    }

    if (res.status === 204) return null;
    return res.json();
}
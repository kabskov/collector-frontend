export function handleImageError(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "/placeholder.jpg";
}
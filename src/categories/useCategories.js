import { createContext, useContext } from "react";

export const CategoryContext = createContext(null);

export function useCategories() {
    return useContext(CategoryContext);
}
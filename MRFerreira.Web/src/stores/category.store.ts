import { create } from "zustand";
import CategoryModel from "../interface/models/category-model"

type CategoryStore = {
  categories: CategoryModel[];
  setCategories: (category: CategoryModel[]) => void;
};

export const useCategoryStore = create<CategoryStore>()((set) => ({
  categories: [],
  setCategories: (category: CategoryModel[]) =>
    set((state) => ({ ...state, categories: category })),
}))
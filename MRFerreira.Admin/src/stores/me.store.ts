import { create } from "zustand";
import MeModel from "../interface/models/me-model";

type MeStore = {
  user: MeModel | null;
  setUser: (user: MeModel) => void;
  clearUser: () => void;
};

export const useMeStore = create<MeStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));

import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      names: [],   // ✔ правильно

      addName: (newName) =>
        set((state) => ({
          names: [newName, ...state.names],  // ✔ правильно
        })),

      deleteName: (index) =>
        set((state) => {
          const newNames = [...state.names];
          newNames.splice(index, 1);
          return { names: newNames };
        }),
    }),
    {
      name: "names-storage", // ключ для localStorage
    }
  )
);


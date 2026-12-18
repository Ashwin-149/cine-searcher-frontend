import { create } from "zustand";
import { persist } from "zustand/middleware";

const useSearchStore = create(
  persist(
    set => ({
      searchKey: "",
      setSearchKey: value => set({ searchKey: value }),
    }),
    {
      name: "search-storage",
    }
  )
);

export default useSearchStore;

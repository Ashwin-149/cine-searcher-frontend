import { create } from "zustand";

const useSearchStore = create(set => ({
  searchKey: "",
  setSearchKey: value => set({ searchKey: value }),
}));

export default useSearchStore;

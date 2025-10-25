import { create } from "zustand";
import { persist } from "zustand/middleware";

type Comment = {
  id: number;
  name: string;
  comment: string;
};

type CommentsStore = {
  comments: Comment[];
  addComment: (newComment: Comment) => void;
};

const useCommentsStore = create<CommentsStore>()(
  persist(
    (set) => ({
      comments: [],
      addComment: (newComment) =>
        set((state) => ({ comments: [...state.comments, newComment] })),
    }),
    { name: "comments-storage" },
  ),
);

export default useCommentsStore;

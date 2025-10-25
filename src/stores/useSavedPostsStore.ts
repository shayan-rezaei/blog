import { create } from "zustand";
import { persist } from "zustand/middleware";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type SavedPostsStore = {
  savedPosts: Post[];
  save: (post: Post) => void;
};

const useSavedPostsStore = create<SavedPostsStore>()(
  persist(
    (set, get) => ({
      savedPosts: [],
      save: (post) => {
        const exist = get().savedPosts.find((item) => item.id === post.id);
        if (exist) {
          set((state) => ({
            savedPosts: state.savedPosts.filter((item) => item.id !== post.id),
          }));
        } else {
          set((state) => ({
            savedPosts: [...state.savedPosts, post],
          }));
        }
      },
    }),
    { name: "saved-post-storage" },
  ),
);

export default useSavedPostsStore;

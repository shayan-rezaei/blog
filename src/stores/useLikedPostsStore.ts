import { create } from "zustand";
import { persist } from "zustand/middleware";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type LikedPostsStore = {
  likedPosts: Post[];
  like: (post: Post) => void;
};

const useLikedPostsStore = create<LikedPostsStore>()(
  persist(
    (set, get) => ({
      likedPosts: [],
      like: (post) => {
        const exist = get().likedPosts.find((item) => item.id === post.id);
        if (exist) {
          set((state) => ({
            likedPosts: state.likedPosts.filter((item) => item.id !== post.id),
          }));
        } else {
          set((state) => ({
            likedPosts: [...state.likedPosts, post],
          }));
        }
      },
    }),
    { name: "liked-post-storage" },
  ),
);

export default useLikedPostsStore;

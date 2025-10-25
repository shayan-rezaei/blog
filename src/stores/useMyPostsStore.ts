import { create } from "zustand";
import { persist } from "zustand/middleware";

type Post = {
  id: number;
  title: string;
  body: string;
};

type MyPostsStore = {
  posts: Post[];
  addNewPost: (newPost: Post) => void;
  removePost: (post: Post) => void;
  updatePost: (updatedPost: Post) => void;
};

const useMyPostsStore = create<MyPostsStore>()(
  persist(
    (set) => ({
      posts: [],
      addNewPost: (newPost) =>
        set((state) => ({
          posts: [...state.posts, newPost],
        })),
      removePost: (post) =>
        set((state) => ({
          posts: state.posts.filter((item) => item.id !== post.id),
        })),
      updatePost: (updatedPost) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === updatedPost.id ? updatedPost : post,
          ),
        })),
    }),
    { name: "my-post-storage" },
  ),
);

export default useMyPostsStore;

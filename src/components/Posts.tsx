import { useQuery } from "@tanstack/react-query";
import { FaHeart, FaRegHeart, FaRegBookmark, FaBookmark } from "react-icons/fa";
import { Link } from "react-router-dom";
import { OrbitProgress } from "react-loading-indicators";

import TextPreview from "./TextPreview";
import useLikedPostsStore from "../stores/useLikedPostsStore";
import useSavedPostsStore from "../stores/useSavedPostsStore";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const Posts = () => {
  const save = useSavedPostsStore((state) => state.save);
  const like = useLikedPostsStore((state) => state.like);
  const likedPosts = useLikedPostsStore((state) => state.likedPosts);
  const savedPosts = useSavedPostsStore((state) => state.savedPosts);

  const queryKey = ["Posts"];
  const queryFn = () =>
    fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
      res.json(),
    );

  const { data, isPending } = useQuery<Post[]>({ queryKey, queryFn });

  return (
    <div>
      {isPending ? (
        <div className="container mx-auto my-5 text-center">
          <OrbitProgress
            variant="track-disc"
            color="#615fff"
            size="small"
            text=""
            textColor=""
          />
        </div>
      ) : (
        <div className="container mx-auto my-5 grid justify-around text-xl md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data?.map((post) => {
            const isSaved = savedPosts.some((p) => p.id === post.id);
            const isLiked = likedPosts.some((p) => p.id === post.id);
            return (
              <div key={post.id}>
                <div className="p-3">
                  <h1 className="h-28 rounded-t-lg bg-gray-200 p-5 font-semibold">
                    {post.title}
                  </h1>
                  <div className="h-24 border border-gray-200 p-5">
                    <TextPreview text={post.body} words={5} />
                  </div>
                  <div className="rounded-b-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <Link
                        to={`/post/${post.id}`}
                        className="mx-5 my-3 cursor-pointer rounded-xl bg-indigo-500 px-7 py-1.5 text-white transition-all duration-300 hover:shadow-xl"
                      >
                        More
                      </Link>
                      <div className="mr-3 flex gap-2">
                        <div onClick={() => like(post)}>
                          {isLiked ? (
                            <FaHeart className="cursor-pointer text-rose-500" />
                          ) : (
                            <FaRegHeart className="cursor-pointer" />
                          )}
                        </div>
                        <div onClick={() => save(post)}>
                          {isSaved ? (
                            <FaBookmark className="cursor-pointer text-yellow-500" />
                          ) : (
                            <FaRegBookmark className="cursor-pointer" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Posts;

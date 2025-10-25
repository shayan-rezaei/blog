import { Link } from "react-router-dom";
import { FaRegBookmark, FaBookmark, FaRegHeart, FaHeart } from "react-icons/fa";

import Header from "../components/Header";
import Title from "../components/Title";
import TextPreview from "../components/TextPreview";
import useLikedPostsStore from "../stores/useLikedPostsStore";
import useSavedPostsStore from "../stores/useSavedPostsStore";

const SavedPosts = () => {
  const like = useLikedPostsStore((state) => state.like);
  const save = useSavedPostsStore((state) => state.save);
  const likedPosts = useLikedPostsStore((state) => state.likedPosts);
  const savedPosts = useSavedPostsStore((state) => state.savedPosts);

  return (
    <div>
      <Header />
      <Title />
      <div className="container mx-auto my-5 grid justify-around text-xl md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {savedPosts.length === 0 ? (
          <h1 className="text-xl font-semibold">There are no saved posts!</h1>
        ) : (
          savedPosts.map((post) => {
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
                      <div className="mr-3 flex gap-3">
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
          })
        )}
      </div>
    </div>
  );
};

export default SavedPosts;

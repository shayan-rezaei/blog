import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FaBookmark, FaHeart, FaRegBookmark, FaRegHeart } from "react-icons/fa";
import { IoMdArrowRoundBack } from "react-icons/io";
import { OrbitProgress } from "react-loading-indicators";

import Header from "../components/Header";
import Title from "../components/Title";
import Comments from "../components/Comments";
import useSavedPostsStore from "../stores/useSavedPostsStore";
import useLikedPostsStore from "../stores/useLikedPostsStore";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const Post = () => {
  const save = useSavedPostsStore((state) => state.save);
  const like = useLikedPostsStore((state) => state.like);
  const likedPosts = useLikedPostsStore((state) => state.likedPosts);
  const savedPosts = useSavedPostsStore((state) => state.savedPosts);

  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const { data, isPending } = useQuery<Post>({
    queryKey: ["Post", id],
    queryFn: () =>
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then((res) =>
        res.json(),
      ),
  });

  const isSaved = savedPosts.some((p) => p.id === data?.id);
  const isLiked = likedPosts.some((p) => p.id === data?.id);

  return (
    <div>
      <Header />
      <Title />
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
        <div className="container mx-auto my-5">
          <h1 className="rounded-t-lg bg-gray-300 p-5 text-2xl font-semibold">
            {data?.title}
          </h1>
          <p className="p-5">{data?.body}</p>
          <div className="mt-5 mb-2 flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="my-3 cursor-pointer gap-2 rounded-xl bg-indigo-500 px-7 py-3 text-white transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-center gap-2">
                <IoMdArrowRoundBack className="text-xl" />
                <h1 className="font-semibold">Back to home</h1>
              </div>
            </button>
            <div className="mr-3 flex gap-2">
              <div onClick={() => like(data!)}>
                {isLiked ? (
                  <FaHeart className="cursor-pointer text-4xl text-rose-500" />
                ) : (
                  <FaRegHeart className="cursor-pointer text-4xl" />
                )}
              </div>
              <div onClick={() => save(data!)}>
                {isSaved ? (
                  <FaBookmark className="cursor-pointer text-4xl text-yellow-500" />
                ) : (
                  <FaRegBookmark className="cursor-pointer text-4xl" />
                )}
              </div>
            </div>
          </div>
          <hr />
          <Comments id={Number(id)} />
        </div>
      )}
    </div>
  );
};

export default Post;

import { IoTrashOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { FaPen } from "react-icons/fa";

import Header from "../components/Header";
import Title from "../components/Title";
import useMyPostsStore from "../stores/useMyPostsStore";

const MyPosts = () => {
  const posts = useMyPostsStore((state) => state.posts);
  const removePost = useMyPostsStore((state) => state.removePost);

  return (
    <div>
      <Header />
      <Title />
      <div className="container mx-auto my-5 grid justify-around text-xl md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {posts.length === 0 ? (
          <h1 className="text-xl font-semibold">
            You haven't created a post yet!
          </h1>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="p-3">
              <h1 className="h-20 rounded-t-lg bg-gray-200 p-5 font-semibold">
                {post.title}
              </h1>
              <div className="h-32 border border-gray-200">
                <p className="px-5 pt-5">{post.body}</p>
                <div className="mt-5 flex flex-row-reverse gap-3 border-t-2 border-gray-300 px-3 py-5">
                  <Link to={`/edit/post/${post.id}`}>
                    <FaPen className="text-yellow-500" />
                  </Link>
                  <button>
                    <IoTrashOutline
                      onClick={() => removePost(post)}
                      className="cursor-pointer text-rose-500"
                    />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyPosts;

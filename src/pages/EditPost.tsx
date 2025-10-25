import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaPen } from "react-icons/fa";

import Header from "../components/Header";
import Title from "../components/Title";
import useMyPostsStore from "../stores/useMyPostsStore";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const posts = useMyPostsStore((state) => state.posts);
  const updatePost = useMyPostsStore((state) => state.updatePost);

  const post = posts.find((p) => p.id === Number(id)) || {
    title: "",
    body: "",
  };

  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  const handleSave = () => {
    updatePost({ id: Number(id), title, body });
    navigate("/my-posts");
  };

  return (
    <div>
      <Header />
      <Title />
      <div className="container mx-auto mt-10 space-y-5">
        <div className="flex items-baseline justify-center gap-5">
          <h1 className="ml-2 text-2xl font-semibold">Title:</h1>
          <input
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            className="w-xl rounded-md border border-gray-500 p-3 outline-0"
          />
        </div>
        <div className="flex items-baseline justify-center gap-5">
          <h1 className="my-3 text-2xl font-semibold">Body:</h1>
          <textarea
            name="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="h-48 w-xl rounded-md border border-gray-500 p-2 outline-0"
          />
        </div>
        <div className="flex justify-center">
          <button
            onClick={handleSave}
            className="cursor-pointer rounded-xl bg-yellow-500 px-8 py-3 text-white transition-all duration-300 hover:shadow-lg"
          >
            <div className="flex items-center gap-2">
              <FaPen />
              <h1 className="font-semibold">EDIT POST</h1>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditPost;

import { FaPlus } from "react-icons/fa";
import { useState } from "react";

import Header from "../components/Header";
import Title from "../components/Title";
import useMyPostsStore from "../stores/useMyPostsStore";
import { Link } from "react-router-dom";

type Post = {
  id: number;
  title: string;
  body: string;
};

const AddNewPost = () => {
  const [myPost, setMyPost] = useState({
    id: Date.now(),
    title: "",
    body: "",
  });

  const addNewPost = useMyPostsStore((state) => state.addNewPost);

  const handlePost = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setMyPost({ ...myPost, [name]: value });
  };

  const handleAddNewPost = (myPost: Post) => {
    addNewPost(myPost);
    setMyPost({
      id: 0,
      title: "",
      body: "",
    });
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
            value={myPost.title}
            onChange={handlePost}
            type="text"
            className="w-xl rounded-md border border-gray-500 p-3 outline-0"
          />
        </div>
        <div className="flex items-baseline justify-center gap-5">
          <h1 className="my-3 text-2xl font-semibold">Body:</h1>
          <textarea
            name="body"
            value={myPost.body}
            onChange={handlePost}
            className="h-48 w-xl rounded-md border border-gray-500 p-2 outline-0"
          />
        </div>
        <div
          onClick={() => handleAddNewPost(myPost)}
          className="flex justify-center"
        >
          <Link
            to="/my-posts"
            className="cursor-pointer rounded-xl bg-indigo-500 px-8 py-3 text-white transition-all duration-300 hover:shadow-lg"
          >
            <div className="flex items-center gap-2">
              <FaPlus />
              <h1 className="font-semibold">ADD NEW POST</h1>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AddNewPost;

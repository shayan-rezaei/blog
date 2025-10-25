import { useState } from "react";
import { IoIosSend } from "react-icons/io";

import useCommentsStore from "../stores/useCommentsStore";

const Comments = ({ id }: { id: number }) => {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const newComment = {
    id,
    name,
    comment,
  };

  const comments = useCommentsStore((state) => state.comments);
  const addComment = useCommentsStore((state) => state.addComment);

  const handelCommnet = () => {
    addComment(newComment);
    setName("");
    setComment("");
  };

  return (
    <div className="my-10">
      <h1 className="mb-5 text-2xl font-semibold">Comments:</h1>
      {comments.map((comment) =>
        comment.id === id && comments.length !== 0 ? (
          <div key={Math.random()} className="space-y-2">
            <div className="my-5 flex w-fit items-baseline gap-3 rounded-md bg-gray-100 p-3">
              <h1 className="text-xl font-semibold">{comment.name}:</h1>
              <h1>{comment.comment}</h1>
            </div>
          </div>
        ) : (
          ""
        ),
      )}
      <hr />
      <div className="mt-10 mb-2">
        <h1 className="mb-2 font-semibold">Name:</h1>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          className="rounded-md border px-2 py-1"
        />
      </div>
      <h1 className="mt-5 mb-2 font-semibold">Comment:</h1>
      <textarea
        onChange={(e) => setComment(e.target.value)}
        value={comment}
        className="w-xl rounded-md border px-2 py-1"
      ></textarea>
      <br />
      <button className="my-5 cursor-pointer gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-white transition-all duration-300 hover:shadow-xl">
        <div
          onClick={() => handelCommnet()}
          className="flex items-center gap-2"
        >
          <IoIosSend className="text-xl" />
          <h1 className="font-semibold">Send</h1>
        </div>
      </button>
    </div>
  );
};

export default Comments;

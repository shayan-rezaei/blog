import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Post from "./pages/Post";
import SavedPosts from "./pages/SavedPosts";
import LikedPosts from "./pages/LikedPosts";
import Users from "./pages/Users";
import MyPosts from "./pages/MyPosts";
import AddNewPost from "./pages/AddNewPost";
import EditPost from "./pages/EditPost";

const App = () => {
  const queryClient = new QueryClient();

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<Post />} />
          <Route path="/saved-posts" element={<SavedPosts />} />
          <Route path="/liked-posts" element={<LikedPosts />} />
          <Route path="/users" element={<Users />} />
          <Route path="/my-posts" element={<MyPosts />} />
          <Route path="/edit/post/:id" element={<EditPost />} />
          <Route path="/add-new-post" element={<AddNewPost />} />
        </Routes>
      </QueryClientProvider>
    </>
  );
};

export default App;

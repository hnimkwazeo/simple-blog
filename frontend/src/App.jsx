import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import AppLayout from "./layout/AppLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Posts from "./pages/Posts";
import PostList from "./pages/PostList";
import Post from "./pages/Post";
import Login from "./pages/Login";
import Stats from "./pages/Stats";
import NoMatch from "./pages/NoMatch";
import AddPost from "./pages/AddPost";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [user, setUser] = useState(null); // 🔥 đưa lên đây

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout user={user} setUser={setUser} />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />

          <Route path="posts" element={<Posts />}>
            <Route index element={<PostList />} />
            <Route path=":slug" element={<Post />} />
          </Route>

          <Route path="login" element={<Login onLogin={setUser} />} />

          <Route
            path="stats"
            element={
              <ProtectedRoute isAuth={user}>
                <Stats />
              </ProtectedRoute>
            }
          />

          <Route
            path="add"
            element={
              <ProtectedRoute isAuth={user}>
                <AddPost />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NoMatch />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

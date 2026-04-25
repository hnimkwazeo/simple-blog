import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://y5xr4v-8080.csb.app/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <div>
      {posts.map((post) => (
        <div key={post.slug}>
          <Link to={`/posts/${post.slug}`}>{post.title}</Link>
        </div>
      ))}
    </div>
  );
}

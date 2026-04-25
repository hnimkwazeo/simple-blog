import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`https://y5xr4v-8080.csb.app/posts/${slug}`)
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, [slug]);

  if (!post) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.description}</p>
    </div>
  );
}

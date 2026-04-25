import { useState } from "react";

export default function AddPost() {
  const [title, setTitle] = useState("");

  const handleAdd = async () => {
    await fetch("https://y5xr4v-8080.csb.app/posts", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        slug: title.toLowerCase().replaceAll(" ", "-"),
        title,
        description: "New post",
        author: "admin",
      }),
    });

    alert("Post added");
  };

  return (
    <div>
      <h2>Add Post</h2>

      <input onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

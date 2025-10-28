import React, { useState } from "react";

export default function Community() {
  const [posts, setPosts] = useState([
    { id: 1, user: "Alice", text: "Feeling calm after meditation 🌸" },
    { id: 2, user: "Bob", text: "Started journaling today ✍️" },
  ]);
  const [newPost, setNewPost] = useState("");

  const addPost = () => {
    if (newPost.trim()) {
      setPosts([...posts, { id: posts.length + 1, user: "You", text: newPost }]);
      setNewPost("");
    }
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Community</h2>
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-gray-800 p-4 rounded-lg">
            <p className="font-semibold text-teal-400">{post.user}</p>
            <p>{post.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex space-x-3">
        <input
          type="text"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="Share something..."
          className="flex-1 px-4 py-2 rounded-lg bg-gray-700 text-white"
        />
        <button
          onClick={addPost}
          className="bg-teal-500 hover:bg-teal-600 px-4 py-2 rounded-lg font-semibold"
        >
          Post
        </button>
      </div>
    </div>
  );
}

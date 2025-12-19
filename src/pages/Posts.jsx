import { Link } from "react-router-dom";
import { posts } from "../data/posts";
import { useEffect, useState } from "react";

function Posts() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <p>Загрузка...</p>;

  return (
    <>
      <h2>Список постов</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Posts;

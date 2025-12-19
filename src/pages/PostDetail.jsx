import { useParams } from "react-router-dom";
import { posts } from "../data/posts";

function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <h3>Пост не найден</h3>;
  }

  return (
    <>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </>
  );
}

export default PostDetail;

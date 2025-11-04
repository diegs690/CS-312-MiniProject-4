import { useAuth } from '../context/AuthContext.jsx';
import BlogPostForm from '../components/BlogPostForm.jsx';
import PostList from '../components/PostList.jsx';
import api from '../api/client.js';

export default function Home() {
  const { user } = useAuth();

  async function createPost(payload) {
    await api.post('/posts', payload);
    window.location.reload();
  }

  return (
    <div className="stack">
      <div className="card stack">
        <h2>React Blog</h2>
        {user ? (
          <>
            <h3>Create a post</h3>
            <BlogPostForm onSubmit={createPost} />
          </>
        ) : (
          <p>Sign in to write and view posts.</p>
        )}
      </div>
      {user ? <PostList /> : null}
    </div>
  );
}

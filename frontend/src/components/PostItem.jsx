import { useAuth } from '../context/AuthContext.jsx';

export default function PostItem({ post, onEdit, onDelete }) {
  const { user } = useAuth();
  const isOwner = user && Number(user.id) === Number(post.author_id);

  return (
    <div className="card stack">
      <div>
        <h3 style={{ margin: 0 }}>{post.title}</h3>
        <div className="meta">
          by {post.author_name || post.author_user_id} · {new Date(post.created_at).toLocaleString()}
        </div>
      </div>
      <div style={{ whiteSpace: 'pre-wrap' }}>{post.body}</div>
      {isOwner && (
        <div className="row">
          <button className="btn" onClick={() => onEdit(post)}>Edit</button>
          <button className="btn" onClick={() => onDelete(post.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}

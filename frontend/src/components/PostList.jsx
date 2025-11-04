import { useEffect, useState } from 'react';
import api from '../api/client.js';
import PostItem from './PostItem.jsx';
import EditPostModal from './EditPostModal.jsx';

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      const { data } = await api.get('/posts');
      setPosts(data);
    } catch (e) {
      // 401 unauthorized or other error → clear posts
      setPosts([]);
    }
  }

  useEffect(() => { load(); }, []);

  async function deletePost(id) {
    await api.delete(`/posts/${id}`);
    setPosts(p => p.filter(x => x.id !== id));
  }

  async function saveEdit(id, payload) {
    const { data } = await api.put(`/posts/${id}`, payload);
    setPosts(p => p.map(x => (x.id === id ? { ...x, ...data } : x)));
    setEditing(null);
  }

  return (
    <div className="stack">
      {posts.map(post => (
        <PostItem key={post.id} post={post} onEdit={setEditing} onDelete={deletePost} />
      ))}
      {editing && (
        <EditPostModal post={editing} onClose={() => setEditing(null)} onSave={saveEdit} />
      )}
    </div>
  );
}

import { useState } from 'react';

export default function BlogPostForm({ onSubmit }) {
  const [form, setForm] = useState({ title: '', body: '' });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) {
      alert('Please fill in title and body.');
      return;
    }
    setLoading(true);
    try {
      await onSubmit({ title: form.title.trim(), body: form.body.trim() });
      // clear the form after successful publish
      setForm({ title: '', body: '' });
    } catch (err) {
      const msg = err?.response?.data?.error || err.message || 'Failed to publish';
      alert(`Publish error: ${msg}`);
      console.error('[Publish]', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="stack" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Post title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        className="input"
        rows={5}
        placeholder="Write your post…"
        value={form.body}
        onChange={(e) => setForm({ ...form, body: e.target.value })}
      />
      <button className="btn" type="submit" disabled={loading || !form.title.trim() || !form.body.trim()}>
        {loading ? 'Publishing…' : 'Publish post'}
      </button>
    </form>
  );
}

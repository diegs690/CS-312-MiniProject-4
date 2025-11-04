import BlogPostForm from './BlogPostForm.jsx';


export default function EditPostModal({ post, onClose, onSave }) {
    return (
        <div className="card" style={{ position:'fixed', inset: '10% 0 0 0', margin:'auto', maxWidth: 700, zIndex: 20 }}>
            <div className="row" style={{ justifyContent:'space-between', alignItems:'center' }}>
                <h3 style={{ margin: 0 }}>Edit Post</h3>
                <button className="ghost" onClick={onClose}>Close</button>
            </div>
            <hr className="sep" />
            <BlogPostForm initial={post} onSubmit={(payload) => onSave(post.id, payload)} />
        </div>
    );
}
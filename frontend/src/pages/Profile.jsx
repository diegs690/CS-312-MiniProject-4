import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/client.js';
import PostItem from '../components/PostItem.jsx';


export default function Profile() {
    const { user } = useAuth();
    const [mine, setMine] = useState([]);

    useEffect(() => {
        async function load() {
        const { data } = await api.get('/posts');
        setMine(data.filter(p => Number(p.author_id) === Number(user?.id)));
    }
    load();
    }, [user]);

    if (!user) return <div className="card"><p>Please sign in to view your profile.</p></div>;

    return (
        <div className="stack">
            <div className="card stack">
                <h2>My Profile</h2>
                <div className="meta">User ID: <strong>{user.user_id}</strong></div>
                {user.name && <div className="meta">Name: {user.name}</div>}
            </div>
            <div className="stack">
                {mine.map(p => <PostItem key={p.id} post={p} onEdit={()=>{}} onDelete={()=>{}} />)}
                {mine.length === 0 && <div className="card">You haven\'t posted anything yet.</div>}
            </div>
        </div>
    );
}
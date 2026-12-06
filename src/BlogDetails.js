import { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { supabase } from './supabaseClient';

const BlogDetails = () => {
    const { id } = useParams();
    const history = useHistory();
    const [blog, setBlog] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getBlog = async () => {
            const { data, error } = await supabase
                .from('blogs')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                setError(error.message);
            } else {
                setBlog(data);
                setError(null);
            }
            setIsPending(false);
        };
        getBlog();
    }, [id]);

    const handleDelete = async () => {
    const { data, error } = await supabase
        .from('blogs')
        .delete()
        .eq('id', blog.id)
        .select();

    if (error) {
        alert('Delete failed: ' + error.message);
        return;
    }
    if (!data || data.length === 0) {
        alert('Nothing was deleted. The delete policy is probably missing.');
        return;
    }
    history.push('/');
};

    return (
        <div className="blog-details">
            {isPending && <div>Loading...</div>}
            {error && <div>{error}</div>}
            {blog && (
                <article>
                    <h2>{blog.title}</h2>
                    <p>Written by {blog.author}</p>
                    <div>{blog.body}</div>
                    <button onClick={handleDelete}>Delete</button>
                </article>
            )}
        </div>
    );
};

export default BlogDetails;
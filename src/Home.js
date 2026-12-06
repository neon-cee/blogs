import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import BlogList from './BlogList';

const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBlogs = async () => {
            const { data, error } = await supabase
                .from('blogs')
                .select('*')
                .order('id', { ascending: false });

            if (error) {
                setError(error.message);
            } else {
                setBlogs(data);
            }

            setIsPending(false);
        };

        fetchBlogs();
    }, []);

    return (
        <div className="home">
            {error && <div>{error}</div>}
            {isPending && <div>Loading...</div>}
            {blogs && <BlogList blogs={blogs} title="All Blogs" />}
        </div>
    );
};

export default Home;
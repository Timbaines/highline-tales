import { useState, useEffect } from 'react';
import { getAllPosts } from '@/services/blogService';
import ImageCardList from '@/components/ui/cards/ImageCardList';
import Grid from '@/components/layouts/Grid';

/***** MODULE STYLES *****/
import styles from '@/pages/blog/BlogPage.module.css';

export default function BlogPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadPosts() {
            try {
                const data = await getAllPosts();
                setPosts(data);
            } catch (error) {
                console.error('Failed to load posts:', error);
            } finally {
                setLoading(false);
            }
        }
        loadPosts();
    }, []);

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading posts...</div>;

    return (
        <>
            <h2>Travel Log</h2>
            <Grid variant="twoColumn" className={styles.blogMargin}>
                <ImageCardList
                    items={posts}
                    contentType="blog"
                    layout="grid"
                />
            </Grid>
        </>
    );
}


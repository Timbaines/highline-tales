import { useState, useEffect } from 'react';
import { getAllActivities } from '@/services/activitiesService';
import ImageCardList from '@/components/ui/cards/ImageCardList';
import Grid from '@/components/layouts/Grid';


/***** MODULE STYLES *****/
import styles from '@/pages/activities/ActivityPage.module.css';

export default function ActivityPage() {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadActivities() {
            try {
                const data = await getAllActivities();
                setActivities(data);
            } catch (error) {
                console.error('Failed to load activities:', error);
            } finally {
                setLoading(false);
            }
        }
        loadActivities();
    }, []);

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading activities...</div>;

    return (
        <>
            <h2>Activities</h2>
            <Grid variant="twoColumn" className={styles.activityMargin}>
                <ImageCardList
                    items={activities}
                    contentType="activity"
                    layout="grid"
                />
            </Grid>
        </>
    );
}



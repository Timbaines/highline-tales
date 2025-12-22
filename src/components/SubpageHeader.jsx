import { useLocation, useMatch, useMatches } from 'react-router-dom';
import PrimaryNav from '@/components/navigation/PrimaryNav';
import { getSubpageHeaderContent } from '@/utils/subpageHeaderContent';

/***** MODULE STYLES *****/
import styles from '@/components/SubpageHeader.module.css';

export default function SubpageHeader() {
    const location = useLocation();
    const matches = useMatches();
    const activityMatch = useMatch('/activities/:slug');

    // GET SLUG OR DATA FROM MATCH OBJECT IF USER IS ON AN INDIVIDUAL ACTIVITY PAGE
    const slug = activityMatch?.params?.slug;
    
    // React Router 7: useMatches() allows us to find data from any active route
    const activityData = matches.find(m => m.pathname.startsWith('/activities/'))?.data?.activity;
    
    // If we are on an activity post, use the activity data from the loader
    const dataForHeader = activityMatch && activityData ? activityData : slug;

    // GET PAGE-SPECIFIC CONTENT VIA UTILITY (decoupled from component)
    const pageContent = getSubpageHeaderContent(location.pathname, dataForHeader);

    // INLINE STYLES FOR DYNAMIC IMAGES AND GRADIENT OVERLAY
    const subHeaderStyle = {
        backgroundImage: `var(--color-gradient-secondary), url(${pageContent.backgroundImage})`,
        minHeight: pageContent.height,
    }

    return (
        <div className={styles.subpageHeader} style={subHeaderStyle}>
            <div className={styles.headerNavContainer}>
                <PrimaryNav />
            </div>
            <div className={styles.subpageHeaderTitle}>
                <p>{pageContent.subtitle}</p>
                <h1>{pageContent.title}</h1>
            </div>
        </div>
    )
};
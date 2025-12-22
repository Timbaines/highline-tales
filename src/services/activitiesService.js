// Removed static import: import { activitiesData } from '@/data/activitiesData';
import { createSlug } from '@/utils/stringUtils';

export async function getAllActivities() {
  try {
    const response = await fetch('/api/activities');
    if (!response.ok) throw new Error('Failed to fetch activities');
    return await response.json();
  } catch (error) {
    console.error('Error in getAllActivities:', error);
    return [];
  }
}

export async function getActivityBySlug(slug) {
  try {
    const activities = await getAllActivities();
    return activities.find(a => createSlug(a.title) === slug) || null;
  } catch (error) {
    console.error('Error in getActivityBySlug:', error);
    return null;
  }
}

export async function searchActivities(query) {
  try {
    const q = String(query).toLowerCase();
    const activities = await getAllActivities();
    return activities.filter(a => a.title.toLowerCase().includes(q));
  } catch (error) {
    console.error('Error in searchActivities:', error);
    return [];
  }
}

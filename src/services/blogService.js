// Removed static import: import { blogData } from '@/data/blogData';

export async function getAllPosts() {
  try {
    const response = await fetch('/api/blogs');
    if (!response.ok) throw new Error('Failed to fetch blogs');
    return await response.json();
  } catch (error) {
    console.error('Error in getAllPosts:', error);
    return [];
  }
}

export async function getPostBySlug(slug) {
  try {
    const posts = await getAllPosts();
    return posts.find(p => p.slug === slug) || null;
  } catch (error) {
    console.error('Error in getPostBySlug:', error);
    return null;
  }
}

export async function getRecentPosts(n = 5) {
  try {
    const posts = await getAllPosts();
    return posts.slice(0, n);
  } catch (error) {
    console.error('Error in getRecentPosts:', error);
    return [];
  }
}

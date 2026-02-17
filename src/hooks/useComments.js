import { useState, useEffect } from 'react';

export function useComments() {
    const [comments, setComments] = useState([]);

    useEffect(() => {
        // Load comments from local storage on mount
        const saved = localStorage.getItem('comments');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Convert timestamp strings back to Date objects
                setComments(parsed.map((c) => ({ ...c, timestamp: new Date(c.timestamp) })));
            } catch (e) {
                console.error('Failed to parse comments', e);
            }
        }
    }, []);

    useEffect(() => {
        // Save comments to local storage whenever they change
        localStorage.setItem('comments', JSON.stringify(comments));
    }, [comments]);

    const addComment = (text, city, userName, homeCity) => {
        const newComment = {
            id: crypto.randomUUID(),
            text,
            user: userName || 'Anonymous',
            homeCity: homeCity || 'Unknown',
            city: city || null, // Posting location (null if not found)
            likes: 0,
            dislikes: 0,
            timestamp: new Date(),
        };
        setComments((prev) => [newComment, ...prev]);
    };

    const handleLike = (id) => {
        setComments((prev) =>
            prev.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
        );
    };

    const handleDislike = (id) => {
        setComments((prev) => {
            return prev
                .map((c) => {
                    if (c.id === id) {
                        const newDislikes = c.dislikes + 1;
                        // Auto-remove if dislikes reach 2
                        if (newDislikes >= 2) {
                            return null;
                        }
                        return { ...c, dislikes: newDislikes };
                    }
                    return c;
                })
                .filter((c) => c !== null);
        });
    };

    return { comments, addComment, handleLike, handleDislike };
}

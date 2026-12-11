import { useEffect, useState } from "react";

export default function LikeButton({ storageKey }) {
    const [likeData, setLikeData] = useState(() => {
        try {
            const saved = localStorage.getItem(storageKey);

            return saved
                ? JSON.parse(saved)
                : { count: 0, liked: false };
        } catch {
            return { count: 0, liked: false };
        }
    });

    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(likeData));
    }, [storageKey, likeData]);

    function handleLike() {
        setLikeData((prev) => ({
            liked: !prev.liked,
            count: prev.liked
                ? prev.count - 1
                : prev.count + 1,
        }));
    }

    return (
        <button
            onClick={handleLike}
            className={`flex items-center gap-2 text-sm transition ${
                likeData.liked
                    ? "text-red-500"
                    : "text-slate-500 hover:text-red-500 dark:text-slate-400"
            }`}
        >
            <span>{likeData.liked ? "♥" : "♡"}</span>
            <span>{likeData.count}</span>
        </button>
    );
}
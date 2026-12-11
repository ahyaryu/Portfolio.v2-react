import { useState } from 'react';
export default function LikeButton(){
    const[likes, setLikes] = useState(0);
    return(
        <button onClick={()=>setLikes(likes+1)} className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 transition hover:border-red-300 hover:text-red-500">
            <span className={likes > 0 ? 'text-red-500' : ''}>{likes > 0 ? '♥':'♡'}</span>{likes}
        </button>
    )
}
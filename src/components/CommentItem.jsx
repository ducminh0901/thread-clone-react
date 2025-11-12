// src/components/CommentItem.jsx
export default function CommentItem({ comment }) {
    return (
        <div className="flex gap-3 items-start bg-white border rounded-lg p-3">
            <img
                src={comment.avatar}
                alt={comment.username}
                className="w-9 h-9 rounded-full"
            />
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-sm font-semibold">
                            {comment.username}
                        </div>
                        <div className="text-xs text-gray-500">
                            {comment.timeAgo}
                        </div>
                    </div>
                </div>
                <p className="mt-2 text-gray-700 text-sm">
                    {comment.body || comment.name}
                </p>
            </div>
        </div>
    );
}

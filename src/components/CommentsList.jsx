// src/components/CommentsList.jsx
import CommentItem from "./CommentItem";

export default function CommentsList({ comments = [], loading = false }) {
    if (loading) {
        return (
            <div className="py-6 text-center text-gray-500">
                Loading comments...
            </div>
        );
    }
    if (!comments.length) {
        return (
            <div className="py-6 text-center text-gray-500">
                No comments yet. Be the first!
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {comments.map((c) => (
                <CommentItem key={c.id} comment={c} />
            ))}
        </div>
    );
}

// src/pages/PostDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import CommentsList from "../components/CommentsList";
import NewCommentModal from "../components/NewCommentModal";

export default function PostDetailPage() {
    const { username, id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [loadingPost, setLoadingPost] = useState(true);
    const [loadingComments, setLoadingComments] = useState(true);
    const [error, setError] = useState(null);

    // modal state
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (!id) return;
        async function fetchPost() {
            setLoadingPost(true);
            try {
                const res = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${id}`
                );
                if (!res.ok) throw new Error("Failed to fetch post");
                const data = await res.json();
                setPost({
                    ...data,
                    // mock username/avatar/time
                    username: `threads_user_${data.userId}`,
                    avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${data.userId}`,
                    timeAgo: "2h",
                });
            } catch (err) {
                setError(err.message || "Error fetching post");
            } finally {
                setLoadingPost(false);
            }
        }
        fetchPost();
    }, [id]);

    useEffect(() => {
        if (!id) return;
        async function fetchComments() {
            setLoadingComments(true);
            try {
                const res = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${id}/comments`
                );
                if (!res.ok) throw new Error("Failed to fetch comments");
                const data = await res.json();
                const mapped = data.map((c, i) => ({
                    id: c.id,
                    name: c.name,
                    body: c.body,
                    email: c.email,
                    username: `user_${c.email.split("@")[0]}`,
                    avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${c.id}`,
                    timeAgo: ["1h", "2h", "6h", "1d", "2d"][i % 5],
                }));
                setComments(mapped);
            } catch (err) {
                setError(err.message || "Error fetching comments");
            } finally {
                setLoadingComments(false);
            }
        }
        fetchComments();
    }, [id]);

    function handleAddComment(newComment) {
        const idNew = Date.now();
        setComments((prev) => [{ id: idNew, ...newComment }, ...prev]);
        setIsModalOpen(false);
    }

    if (loadingPost) {
        return (
            <div className="py-20 text-center text-gray-500">
                Loading post...
            </div>
        );
    }
    if (error) {
        return (
            <div className="py-20 text-center text-red-500">Error: {error}</div>
        );
    }
    if (!post) {
        return <div className="py-20 text-center">No post found</div>;
    }

    return (
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <article className="bg-white border rounded-xl shadow-sm p-4 mb-6">
                <header className="flex items-start gap-3">
                    <img
                        src={post.avatar}
                        alt={post.username}
                        className="w-11 h-11 rounded-full"
                    />
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-semibold text-sm">
                                    {post.username}
                                </div>
                                <div className="text-xs text-gray-500">
                                    {post.timeAgo}
                                </div>
                            </div>
                        </div>
                        <h2 className="mt-3 text-lg font-semibold text-gray-900">
                            {post.title}
                        </h2>
                        <p className="mt-2 text-gray-700 whitespace-pre-line">
                            {post.body}
                        </p>
                    </div>
                </header>

                <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100"
                        aria-label="Comment"
                    >
                        <MessageSquare className="w-4 h-4" />
                        Comment
                    </button>
                </div>
            </article>

            <section>
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold">Comments</h3>
                    <span className="text-sm text-gray-500">
                        {loadingComments
                            ? "Loading..."
                            : `${comments.length} comments`}
                    </span>
                </div>
                <CommentsList comments={comments} loading={loadingComments} />
            </section>
            {isModalOpen && (
                <NewCommentModal
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleAddComment}
                />
            )}
        </div>
    );
}

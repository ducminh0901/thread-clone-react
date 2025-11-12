// src/components/NewCommentModal.jsx
import { useState } from "react";

export default function NewCommentModal({ onClose, onSubmit }) {
    const [text, setText] = useState("");
    const [name, setName] = useState("You");

    function handleSubmit(e) {
        e.preventDefault();
        if (!text.trim()) return;
        const newComment = {
            name,
            body: text,
            username: `user_${name.replace(/\s+/g, "_").toLowerCase()}`,
            avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${encodeURIComponent(
                name
            )}`,
            timeAgo: "Now",
        };
        onSubmit(newComment);
        setText("");
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* backdrop */}
            <div
                className="absolute inset-0 bg-black/40"
                onClick={onClose}
                aria-hidden
            />
            <div className="relative w-full max-w-lg mx-4">
                <div className="bg-white rounded-xl shadow-lg p-4">
                    <h3 className="text-lg font-semibold mb-2">
                        Add a comment
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border rounded-md px-3 py-2 text-sm"
                            placeholder="Your display name"
                        />
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            rows={4}
                            className="w-full border rounded-md px-3 py-2 text-sm"
                            placeholder="Write your comment..."
                        />
                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 rounded-md border"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-md bg-blue-600 text-white"
                            >
                                Post
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

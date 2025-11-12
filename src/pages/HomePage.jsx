import { useEffect, useState } from "react";
import PostItem from "@/components/PostItem";

export default function HomePage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const res = await fetch(
                    "https://jsonplaceholder.typicode.com/posts"
                );
                const data = await res.json();

                // Thêm mock data vào mỗi post
                const fakePosts = data.slice(0, 5).map((post, index) => ({
                    ...post,
                    username: `threads_user_${post.userId}`,
                    avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${post.userId}`,
                    timeAgo: ["1h", "2h", "1d", "3d", "1w"][index % 5],
                    likes: Math.floor(Math.random() * 500),
                    comments: Math.floor(Math.random() * 100),
                    reposts: Math.floor(Math.random() * 50),
                    shares: Math.floor(Math.random() * 30),
                }));

                setPosts(fakePosts);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchPosts();
    }, []);

    if (loading)
        return (
            <div className="flex justify-center items-center py-20 text-gray-500">
                Loading posts...
            </div>
        );

    return (
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold mb-6"> Threads Feed</h1>

            {posts.map((post) => (
                <PostItem key={post.id} post={post} />
            ))}
        </div>
    );
}

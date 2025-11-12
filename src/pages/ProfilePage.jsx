import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import PostItem from "@/components/PostItem";

export default function ProfilePage() {
    const { username } = useParams();

    const userId = username && username.length ? (username.length % 10) + 1 : 1;

    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loadingUser, setLoadingUser] = useState(true);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${userId}`
                );

                if (!res.ok) throw new Error("Failed to fetch user info");

                const data = await res.json();

                // Thêm dữ liệu giả (avatar, followers, bio)
                setUser({
                    ...data,
                    avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${username}`,
                    followers: Math.floor(Math.random() * 5000) + 100,
                    bio: `Hi, I'm ${data.name}. I want to be a FE developer in the future`,
                });
            } catch (err) {
                setError(err.message);
            } finally {
                setLoadingUser(false);
            }
        }

        fetchUser();
    }, [userId, username]);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const res = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${userId}/posts`
                );
                if (!res.ok) throw new Error("Failed to fetch posts");
                const data = await res.json();

                const mockPosts = data.slice(0, 5).map((p) => ({
                    ...p,
                    username,
                    avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${username}`,
                    timeAgo: "2h",
                    likes: Math.floor(Math.random() * 200),
                    comments: Math.floor(Math.random() * 80),
                    reposts: Math.floor(Math.random() * 30),
                }));

                setPosts(mockPosts);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoadingPosts(false);
            }
        }

        fetchPosts();
    }, [userId, username]);

    if (loadingUser || loadingPosts) {
        return (
            <div className="p-6 text-gray-500 text-center">
                Loading user info...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6 text-red-500 text-center">Error: {error}</div>
        );
    }

    if (!user) {
        return (
            <div className="p-6 text-gray-500 text-center">User not found.</div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-6">
            {/* Profile Header */}
            <section className="flex flex-col items-center text-center mb-6">
                <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 rounded-full border mb-3"
                />
                <h1 className="text-xl font-semibold">{user.name}</h1>
                <p className="text-gray-500">@{username}</p>
                <p className="mt-2 text-gray-700 text-sm max-w-md">
                    {user.bio}
                </p>

                <div className="flex gap-6 mt-3 text-sm text-gray-500">
                    <span>
                        <strong>{user.followers}</strong> followers
                    </span>
                    <span>
                        <strong>{posts.length}</strong> posts
                    </span>
                </div>

                <div className="mt-4">
                    <Button className="bg-black text-white w-full px-5 py-2 rounded-full hover:bg-gray-800">
                        Edit profile
                    </Button>
                </div>
            </section>

            {/* Tabs Section */}
            <Tabs defaultValue="threads" className="w-full">
                <TabsList className="grid grid-cols-4 mx-auto w-full gap-2 border rounded-lg px-2 py-1 bg-gray-50">
                    <TabsTrigger
                        value="threads"
                        className="data-[state=active]:font-semibold"
                    >
                        Threads
                    </TabsTrigger>
                    <TabsTrigger
                        value="replies"
                        className="data-[state=active]:font-semibold"
                    >
                        Replies
                    </TabsTrigger>
                    <TabsTrigger
                        value="media"
                        className="data-[state=active]:font-semibold"
                    >
                        Media
                    </TabsTrigger>
                    <TabsTrigger
                        value="reposts"
                        className="data-[state=active]:font-semibold"
                    >
                        Reposts
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="threads" className="mt-4">
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <PostItem key={post.id} post={post} />
                        ))
                    ) : (
                        <p className="text-center text-gray-500">
                            No threads yet.
                        </p>
                    )}
                </TabsContent>

                <TabsContent value="replies">
                    <p className="text-center text-gray-500 py-4">
                        No replies yet.
                    </p>
                </TabsContent>

                <TabsContent value="media">
                    <p className="text-center text-gray-500 py-4">
                        No media uploaded.
                    </p>
                </TabsContent>

                <TabsContent value="reposts">
                    <p className="text-center text-gray-500 py-4">
                        No reposts available.
                    </p>
                </TabsContent>
            </Tabs>
        </div>
    );
}

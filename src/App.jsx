import { BrowserRouter, Routes, Route } from "react-router-dom";
import DefaultLayout from "./layouts/DefaultLayout";

import HomePage from "./pages/HomePage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import ActivityPage from "./pages/ActivityPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import FollowingPage from "./pages/FollowingPage.jsx";
import GhostPostsPage from "./pages/GhostPage.jsx";
import PostDetailPage from "./pages/PostDetailPage.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<DefaultLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/activity" element={<ActivityPage />} />
                    <Route path="/following" element={<FollowingPage />} />
                    <Route path="/ghost-posts" element={<GhostPostsPage />} />
                    <Route path="/:username" element={<ProfilePage />} />
                    <Route
                        path="/:username/post/:id"
                        element={<PostDetailPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

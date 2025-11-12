import Header from "../components/Header";
import Navigation from "../layouts/Navigation.jsx";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function DefaultLayout() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
            {/* Header */}
            <Header />

            {/* Main content */}
            <main className="flex-1 w-full max-w-2xl mx-auto p-4 sm:p-6">
                {/* Outlet hiển thị trang tương ứng */}
                <Outlet />
            </main>

            {/* Bottom Navigation (ẩn trên desktop) */}
            <Navigation />

            <Footer />
        </div>
    );
}

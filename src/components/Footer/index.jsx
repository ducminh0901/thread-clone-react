import { NavLink } from "react-router-dom";

export default function Footer() {
    const navs = [
        { to: "/", label: "Home", icon: "🏠" },
        { to: "/search", label: "Search", icon: "🔍" },
        { to: "/activity", label: "Activity", icon: "💬" },
        { to: "/following", label: "Following", icon: "👥" },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 sm:hidden">
            {navs.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                        `flex flex-col items-center text-sm ${
                            isActive ? "text-black font-bold" : "text-gray-500"
                        }`
                    }
                >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                </NavLink>
            ))}
        </nav>
    );
}

import { NavLink } from "react-router-dom";

export default function Navigation() {
    const links = [
        { to: "/", label: "Home", icon: "🏠" },
        { to: "/search", label: "Search", icon: "🔍" },
        { to: "/activity", label: "Activity", icon: "❤️" },
        { to: "/following", label: "Following", icon: "👥" },
        { to: "/ghost-posts", label: "Ghosts", icon: "👻" },
    ];

    return (
        <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2">
            {links.map((link) => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                        `flex flex-col items-center text-sm ${
                            isActive ? "text-black font-bold" : "text-gray-500"
                        }`
                    }
                >
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                </NavLink>
            ))}
        </nav>
    );
}

// // components/layout/Sidebar.tsx
// 'use client';

// import { Bell, Building2, FileText, IndianRupee, LayoutDashboard, Link2Icon, Mail, SettingsIcon, Users } from 'lucide-react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';

// const menuItems = [
//     { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
//     { path: '/users', label: 'Users', icon: Users },
//     { path: '/organizations', label: 'Organizations', icon: Building2 },
//     { path: '/quotations', label: 'Quotations', icon: FileText },
//     { path: '/newsletter', label: 'Newsletter', icon: Mail },
//     { path: '/notifications', label: 'Notifications', icon: Bell },
//     { path: '/revenue', label: 'Revenue', icon: IndianRupee },
//     { path: '/skyshare', label: 'SkyShare', icon: Link2Icon },
//     { path: '/settings', label: 'Settings', icon: SettingsIcon },
// ];

// export default function Sidebar() {
//     const pathname = usePathname();

//     return (
//         <aside className="w-64 bg-white  text-gray-800 flex flex-col">
//             <div className="p-4 border-b border-gray-800">
//                 <h1 className="text-xl font-bold">LinkManager</h1>
//                 <p className="text-sm text-gray-400">Admin Dashboard</p>
//             </div>

//             <nav className="flex-1 p-4">
//                 {menuItems.map((item) => (
                    
//                     <Link
//                         key={item.path}
//                         href={item.path}
//                         className={`flex items-center space-x-3 px-4 py-2 rounded-lg mb-1 transition ${pathname === item.path
//                                 ? 'bg-gradient-to-tl from-purple-500 to-indigo-500 text-white'
//                                 : 'text-gray-600 hover:bg-gradient-to-tl from-purple-300 to-indigo-300'
//                             }`}
//                     >
//                         <span className='text-gray-600 hover:text-blue-500'>
//                             <item.icon className='h-5 w-5'/>
//                         </span>
//                         <span>{item.label}</span>
//                     </Link>
//                 ))}
//             </nav>

//             <div className="p-4 border-t border-gray-800">
//                 <button className="flex items-center space-x-3 text-gray-600 hover:text-white w-full">
//                     <span>🚪</span>
//                     <span>Logout</span>
//                 </button>
//             </div>
//         </aside>
//     );
// }


// components/layout/Sidebar.tsx
'use client';

import { useState, useEffect } from 'react';
import { Bell, Building2, FileText, IndianRupee, LayoutDashboard, Link2Icon, Mail, SettingsIcon, Users, ChevronLeft, ChevronRight, ArrowRightIcon, LogOutIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/users', label: 'Users', icon: Users },
    { path: '/organizations', label: 'Organizations', icon: Building2 },
    { path: '/quotations', label: 'Quotations', icon: FileText },
    { path: '/newsletter', label: 'Newsletter', icon: Mail },
    { path: '/notifications', label: 'Notifications', icon: Bell },
    { path: '/revenue', label: 'Revenue', icon: IndianRupee },
    { path: '/skyshare', label: 'SkyShare', icon: Link2Icon },
    { path: '/settings', label: 'Settings', icon: SettingsIcon },
];

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        // Load saved state from localStorage
        const savedState = localStorage.getItem('sidebarCollapsed');
        if (savedState !== null) {
            setIsCollapsed(JSON.parse(savedState));
        }
    }, []);

    const toggleSidebar = () => {
        const newState = !isCollapsed;
        setIsCollapsed(newState);
        localStorage.setItem('sidebarCollapsed', JSON.stringify(newState));
    };

    return (
        <aside 
            className={`bg-white text-gray-800 flex flex-col transition-all duration-300 ease-in-out relative shadow-lg ${
                isCollapsed ? 'w-20' : 'w-64'
            }`}
        >
            {/* Logo Section - Hide text when collapsed */}
            <div className={`p-4 border-b border-gray-200 transition-all duration-300 ${isCollapsed ? 'px-2' : ''}`}>
                {!isCollapsed ? (
                    <div className="overflow-hidden">
                        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent whitespace-nowrap">
                            LinkManager
                        </h1>
                        <p className="text-xs text-gray-400 mt-1 whitespace-nowrap">
                            Admin Dashboard
                        </p>
                    </div>
                ) : (
                    <div className="flex justify-center">
                        {/* Show only icon or mini logo when collapsed */}
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
                            <Link2Icon className="h-5 w-5 text-white" />
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 p-4 overflow-y-auto">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        href={item.path}
                        className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg mb-1 transition-all duration-200 group ${
                            pathname === item.path
                                ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                                : 'text-gray-600 hover:bg-gradient-to-r hover:from-purple-200 hover:to-indigo-200'
                        } ${isCollapsed ? 'justify-center px-2' : ''}`}
                        title={isCollapsed ? item.label : ''}
                    >
                        <span className={`transition-colors duration-200 ${
                            pathname === item.path 
                                ? 'text-white' 
                                : 'text-gray-500 group-hover:text-indigo-600'
                        }`}>
                            <item.icon className='h-5 w-5' />
                        </span>
                        {!isCollapsed && (
                            <span className={`text-sm font-medium whitespace-nowrap ${
                                pathname === item.path ? 'text-white' : 'text-gray-700 group-hover:text-indigo-700'
                            }`}>
                                {item.label}
                            </span>
                        )}
                    </Link>
                ))}
            </nav>

            {/* Logout Button */}
            <div className="p-4 border-t border-gray-200">
                <button className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-100 w-full transition-all duration-200 ${
                    isCollapsed ? 'justify-center px-2' : ''
                }`} title={isCollapsed ? 'Logout' : ''}>
                    <span className="text-lg">
                        <LogOutIcon/>
                    </span>
                    {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
                </button>
            </div>

            {/* Toggle Button - Centered Vertically */}
            <div className="absolute top-1/2 -right-3 transform -translate-y-1/2">
                <button
                    onClick={toggleSidebar}
                    className="bg-white border border-gray-300 rounded-full p-1.5 shadow-md hover:bg-gray-50 transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    {isCollapsed ? (
                        <ChevronRight className="h-4 w-4 text-gray-600" />
                    ) : (
                        <ChevronLeft className="h-4 w-4 text-gray-600" />
                    )}
                </button>
            </div>
        </aside>
    );
}
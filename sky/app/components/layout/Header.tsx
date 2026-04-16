// // components/layout/Header.tsx
// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';

// interface Notification {
//   id: string;
//   title: string;
//   message: string;
//   type: 'info' | 'success' | 'warning' | 'error';
//   read: boolean;
//   createdAt: string;
// }

// interface User {
//   name: string;
//   email: string;
//   avatar?: string;
//   role: string;
// }

// export default function Header() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const [notifications, setNotifications] = useState<Notification[]>([]);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const [user, setUser] = useState<User | null>(null);
  
//   const notificationRef = useRef<HTMLDivElement>(null);
//   const userMenuRef = useRef<HTMLDivElement>(null);
//   const pathname = usePathname();

//   useEffect(() => {
//     fetchUserData();
//     fetchNotifications();
    
//     // Handle click outside
//     const handleClickOutside = (event: MouseEvent) => {
//       if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
//         setShowNotifications(false);
//       }
//       if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
//         setShowUserMenu(false);
//       }
//     };
    
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const fetchUserData = async () => {
//     try {
//       const response = await fetch('/api/auth/me');
//       const data = await response.json();
//       setUser(data);
//     } catch (error) {
//       console.error('Error fetching user:', error);
//     }
//   };

//   const fetchNotifications = async () => {
//     try {
//       const response = await fetch('/api/notifications?limit=10');
//       const data = await response.json();
//       setNotifications(data);
//       setUnreadCount(data.filter((n: Notification) => !n.read).length);
//     } catch (error) {
//       console.error('Error fetching notifications:', error);
//     }
//   };

//   const markAsRead = async (notificationId: string) => {
//     try {
//       await fetch(`/api/notifications/${notificationId}/read`, { method: 'POST' });
//       setNotifications(prev => 
//         prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
//       );
//       setUnreadCount(prev => prev - 1);
//     } catch (error) {
//       console.error('Error marking notification as read:', error);
//     }
//   };

//   const markAllAsRead = async () => {
//     try {
//       await fetch('/api/notifications/mark-all-read', { method: 'POST' });
//       setNotifications(prev => prev.map(n => ({ ...n, read: true })));
//       setUnreadCount(0);
//     } catch (error) {
//       console.error('Error marking all as read:', error);
//     }
//   };

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Implement search functionality
//     console.log('Searching for:', searchQuery);
//     // You can redirect to search results page or filter current page data
//     window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
//   };

//   const handleLogout = async () => {
//     try {
//       await fetch('/api/auth/logout', { method: 'POST' });
//       window.location.href = '/login';
//     } catch (error) {
//       console.error('Error logging out:', error);
//     }
//   };

//   const getNotificationIcon = (type: string) => {
//     switch (type) {
//       case 'success': return '✅';
//       case 'warning': return '⚠️';
//       case 'error': return '❌';
//       default: return 'ℹ️';
//     }
//   };

//   const getTimeAgo = (date: string) => {
//     const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
//     if (seconds < 60) return `${seconds}s ago`;
//     const minutes = Math.floor(seconds / 60);
//     if (minutes < 60) return `${minutes}m ago`;
//     const hours = Math.floor(minutes / 60);
//     if (hours < 24) return `${hours}h ago`;
//     const days = Math.floor(hours / 24);
//     return `${days}d ago`;
//   };

//   // Get page title based on current path
//   const getPageTitle = () => {
//     const titles: { [key: string]: string } = {
//       '/dashboard': 'Dashboard',
//       '/users': 'User Management',
//       '/organizations': 'Organizations',
//       '/quotations': 'Quotations',
//       '/newsletter': 'Newsletter',
//       '/notifications': 'Notifications',
//       '/revenue': 'Revenue Dashboard',
//       '/skyshare': 'SkyShare Management',
//       '/settings': 'Settings',
//     };
//     return titles[pathname] || 'Admin Panel';
//   };

//   return (
//     <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
//       <div className="px-6 py-3">
//         <div className="flex items-center justify-between">
//           {/* Left section - Page title & breadcrumb */}
//           <div className="flex items-center space-x-4">
//             <div className="lg:hidden">
//             </div>
//             <div>
//               <h1 className="text-2xl font-semibold text-gray-800">{getPageTitle()}</h1>
//               <p className="text-sm text-gray-500 mt-0.5">
//                 {new Date().toLocaleDateString('en-US', { 
//                   weekday: 'long', 
//                   year: 'numeric', 
//                   month: 'long', 
//                   day: 'numeric' 
//                 })}
//               </p>
//             </div>
//           </div>

//           {/* Right section - Search, Notifications, User Menu */}
//           <div className="flex items-center space-x-4">
//             {/* Search Bar */}
//             <form onSubmit={handleSearch} className="hidden md:block">
//               <div className="relative">
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search users, links, or organizations..."
//                   className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-600 focus:border-transparent text-sm placeholder:text-gray-600"
//                 />
//                 <svg
//                   className="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                   />
//                 </svg>
//               </div>
//             </form>

//             {/* Notifications Dropdown */}
//             <div className="relative" ref={notificationRef}>
//               <button
//                 onClick={() => setShowNotifications(!showNotifications)}
//                 className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100 focus:outline-none"
//               >
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
//                   />
//                 </svg>
//                 {unreadCount > 0 && (
//                   <span className="absolute top-1 right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
//                     {unreadCount > 9 ? '9+' : unreadCount}
//                   </span>
//                 )}
//               </button>

//               {showNotifications && (
//                 <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
//                   <div className="flex items-center justify-between p-3 border-b border-gray-200">
//                     <h3 className="font-semibold text-gray-800">Notifications</h3>
//                     {unreadCount > 0 && (
//                       <button
//                         onClick={markAllAsRead}
//                         className="text-xs text-blue-600 hover:text-blue-700"
//                       >
//                         Mark all as read
//                       </button>
//                     )}
//                   </div>
//                   <div className="max-h-96 overflow-y-auto">
//                     {notifications.length === 0 ? (
//                       <div className="p-4 text-center text-gray-500">
//                         No notifications
//                       </div>
//                     ) : (
//                       notifications.map((notification) => (
//                         <div
//                           key={notification.id}
//                           onClick={() => markAsRead(notification.id)}
//                           className={`p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition ${
//                             !notification.read ? 'bg-blue-50' : ''
//                           }`}
//                         >
//                           <div className="flex items-start space-x-2">
//                             <span className="text-lg">{getNotificationIcon(notification.type)}</span>
//                             <div className="flex-1">
//                               <p className="text-sm font-medium text-gray-800">{notification.title}</p>
//                               <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
//                               <p className="text-xs text-gray-400 mt-1">
//                                 {getTimeAgo(notification.createdAt)}
//                               </p>
//                             </div>
//                             {!notification.read && (
//                               <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
//                             )}
//                           </div>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                   <Link
//                     href="/notifications"
//                     className="block p-3 text-center text-sm text-blue-600 hover:bg-gray-50 rounded-b-lg"
//                   >
//                     View all notifications
//                   </Link>
//                 </div>
//               )}
//             </div>

//             {/* User Menu Dropdown */}
//             <div className="relative" ref={userMenuRef}>
//               <button
//                 onClick={() => setShowUserMenu(!showUserMenu)}
//                 className="flex items-center space-x-3 focus:outline-none"
//               >
//                 <div className="flex items-center space-x-3">
//                   {user?.avatar ? (
//                     <Image
//                       src={user.avatar}
//                       alt={user.name}
//                       width={40}
//                       height={40}
//                       className="rounded-full object-cover"
//                     />
//                   ) : (
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
//                       {user?.name?.charAt(0).toUpperCase() || 'A'}
//                     </div>
//                   )}
//                   <div className="hidden md:block text-left">
//                     <p className="text-sm font-medium text-gray-800">{user?.name || 'Admin User'}</p>
//                     <p className="text-xs text-gray-500">{user?.role || 'Administrator'}</p>
//                   </div>
//                   <svg
//                     className="hidden md:block w-4 h-4 text-gray-400"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 9l-7 7-7-7"
//                     />
//                   </svg>
//                 </div>
//               </button>

//               {showUserMenu && (
//                 <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
//                   <div className="p-3 border-b border-gray-200">
//                     <p className="text-sm font-medium text-gray-800">{user?.name}</p>
//                     <p className="text-xs text-gray-500">{user?.email}</p>
//                   </div>
//                   <div className="py-1">
//                     <Link
//                       href="/settings/profile"
//                       className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                       </svg>
//                       Your Profile
//                     </Link>
//                     <Link
//                       href="/settings/account"
//                       className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                       </svg>
//                       Account Settings
//                     </Link>
//                     <Link
//                       href="/settings/billing"
//                       className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
//                       </svg>
//                       Billing
//                     </Link>
//                     <hr className="my-1" />
//                     <button
//                       onClick={handleLogout}
//                       className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
//                     >
//                       <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//                       </svg>
//                       Logout
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Search Bar */}
//       <div className="md:hidden px-6 pb-3">
//         <form onSubmit={handleSearch}>
//           <div className="relative">
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search..."
//               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
//             />
//             <svg
//               className="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               />
//             </svg>
//           </div>
//         </form>
//       </div>
//     </header>
//   );
// }


'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  CreditCard,
  LogOut
} from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

interface User {
  name: string;
  email: string;
  avatar?: string;
  role: string;
}

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [user, setUser] = useState<User | null>(null);

  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    fetchUserData();
    fetchNotifications();

    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/notifications?limit=10');
      const data = await response.json();
      setNotifications(data);
      setUnreadCount(data.filter((n: Notification) => !n.read).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const markAsRead = async (notificationId: string) => {
    try {
      await fetch(`/api/notifications/${notificationId}/read`, { method: 'POST' });
      setNotifications(prev =>
        prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
      );
      setUnreadCount(prev => prev - 1);
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await fetch('/api/notifications/mark-all-read', { method: 'POST' });
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/login';
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  };

  const getTimeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const getPageTitle = () => {
    const titles: { [key: string]: string } = {
      '/dashboard': 'Dashboard',
      '/users': 'User Management',
      '/organizations': 'Organizations',
      '/quotations': 'Quotations',
      '/newsletter': 'Newsletter',
      '/notifications': 'Notifications',
      '/revenue': 'Revenue Dashboard',
      '/skyshare': 'SkyShare Management',
      '/settings': 'Settings',
    };
    return titles[pathname] || 'Admin Panel';
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between">

          {/* Left */}
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">{getPageTitle()}</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center space-x-4">

            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search users, links, or organizations..."
                  className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-600 text-sm"
                />
              </div>
            </form>

            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100"
              >
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 text-xs bg-red-600 text-white px-1 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border rounded-lg">
                  <div className="p-3 border-b flex justify-between">
                    <span>Notifications</span>
                    <button onClick={markAllAsRead} className="text-blue-600 text-xs">
                      Mark all as read
                    </button>
                  </div>

                  {notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className="p-3 hover:bg-gray-50 cursor-pointer"
                    >
                      {getNotificationIcon(n.type)} {n.title}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* User */}
            <div className="relative" ref={userMenuRef}>
              <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
                  {user?.name?.charAt(0) || 'A'}
                </div>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-60 bg-white border rounded-lg shadow-lg">
                  <Link href="/settings/profile" className="flex items-center px-4 py-2 hover:bg-gray-100">
                    <User className="w-4 h-4 mr-2" /> Profile
                  </Link>
                  <Link href="/settings/account" className="flex items-center px-4 py-2 hover:bg-gray-100">
                    <Settings className="w-4 h-4 mr-2" /> Settings
                  </Link>
                  <Link href="/settings/billing" className="flex items-center px-4 py-2 hover:bg-gray-100">
                    <CreditCard className="w-4 h-4 mr-2" /> Billing
                  </Link>
                  <button onClick={handleLogout} className="flex items-center px-4 py-2 text-red-600 hover:bg-red-50 w-full">
                    <LogOut className="w-4 h-4 mr-2" /> Logout
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-6 pb-3">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg"
              placeholder="Search..."
            />
          </div>
        </form>
      </div>
    </header>
  );
}
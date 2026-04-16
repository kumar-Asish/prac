// app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import StatsCard from '../components/dashboard/StatsCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import RecentNotifications from '../components/dashboard/RecentNotifications';

interface DashboardStats {
  totalUsers: number;
  totalLinks: number;
  totalFreeLinks: number;
  totalOrgLinks: number;
  totalClicks: number;
  totalNewsletterCount: number;
  totalFeedbacks: number;
  totalQuotes: number;
  totalNewQuotes: number;
  totalOrgs: number;
  freeUsers: number;
  paidUsers: number;
  totalRevenu:number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/dashboard/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600">Welcome back, Admin!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Users" value={stats?.totalUsers} icon="👥" color="blue" />
        <StatsCard title="Total Links" value={stats?.totalLinks} icon="🔗" color="green" />
        <StatsCard title="Total Clicks" value={stats?.totalClicks} icon="👆" color="purple" />
        <StatsCard title="Revenue" value={12345} icon="💰" color="yellow" />
        <StatsCard title="Free Users" value={stats?.freeUsers} icon="🎁" color="gray" />
        <StatsCard title="Paid Users" value={stats?.paidUsers} icon="⭐" color="gold" />
        <StatsCard title="Organizations" value={stats?.totalOrgs} icon="🏢" color="indigo" />
        <StatsCard title="New Quotes" value={stats?.totalNewQuotes} icon="📝" color="red" />
      </div>

      {/* Revenue Graph & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <RecentNotifications />
        </div>
      </div>
    </div>
  );
}
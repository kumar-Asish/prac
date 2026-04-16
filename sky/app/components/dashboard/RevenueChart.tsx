// components/dashboard/RevenueChart.tsx
'use client';

import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface RevenueData {
  month: string;
  revenue: number;
  subscriptions: number;
  clicks: number;
}

interface ChartType {
  type: 'line' | 'area' | 'bar';
  label: string;
}

export default function RevenueChart() {
  const [data, setData] = useState<RevenueData[]>([]);
  const [chartType, setChartType] = useState<ChartType['type']>('area');
  const [timeRange, setTimeRange] = useState<'6months' | '12months' | 'all'>('6months');
  const [loading, setLoading] = useState(true);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [growth, setGrowth] = useState(0);

  useEffect(() => {
    fetchRevenueData();
  }, [timeRange]);

  const fetchRevenueData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const response = await fetch(`/api/revenue?range=${timeRange}`);
      const data = await response.json();
      
      // Mock data for demonstration
      const mockData: RevenueData[] = [
        { month: 'Jan', revenue: 12500, subscriptions: 145, clicks: 125000 },
        { month: 'Feb', revenue: 14200, subscriptions: 162, clicks: 142000 },
        { month: 'Mar', revenue: 16800, subscriptions: 189, clicks: 168000 },
        { month: 'Apr', revenue: 15400, subscriptions: 175, clicks: 154000 },
        { month: 'May', revenue: 18900, subscriptions: 210, clicks: 189000 },
        { month: 'Jun', revenue: 22300, subscriptions: 245, clicks: 223000 },
        { month: 'Jul', revenue: 25600, subscriptions: 278, clicks: 256000 },
        { month: 'Aug', revenue: 28900, subscriptions: 312, clicks: 289000 },
        { month: 'Sep', revenue: 31200, subscriptions: 334, clicks: 312000 },
        { month: 'Oct', revenue: 34500, subscriptions: 367, clicks: 345000 },
        { month: 'Nov', revenue: 37800, subscriptions: 398, clicks: 378000 },
        { month: 'Dec', revenue: 42300, subscriptions: 445, clicks: 423000 },
      ];

      let filteredData = mockData;
      if (timeRange === '6months') {
        filteredData = mockData.slice(-6);
      } else if (timeRange === '12months') {
        filteredData = mockData.slice(-12);
      }

      setData(filteredData);
      
      // Calculate total revenue and growth
      const total = filteredData.reduce((sum, item) => sum + item.revenue, 0);
      setTotalRevenue(total);
      
      if (filteredData.length >= 2) {
        const lastMonth = filteredData[filteredData.length - 1].revenue;
        const prevMonth = filteredData[filteredData.length - 2].revenue;
        const growthRate = ((lastMonth - prevMonth) / prevMonth) * 100;
        setGrowth(growthRate);
      }
    } catch (error) {
      console.error('Error fetching revenue data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return value.toString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800 mb-2">{label}</p>
          {payload.map((p: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: p.color }}>
              {p.name}: {p.name === 'Revenue' ? formatCurrency(p.value) : formatNumber(p.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    const commonProps = {
      data: data,
      margin: { top: 10, right: 30, left: 0, bottom: 0 },
    };

    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis yAxisId="left" stroke="#6b7280" tickFormatter={formatCurrency} />
            <YAxis yAxisId="right" orientation="right" stroke="#6b7280" tickFormatter={formatNumber} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Revenue"
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="subscriptions"
              stroke="#10b981"
              strokeWidth={2}
              name="New Subscriptions"
              dot={{ r: 4 }}
            />
          </LineChart>
        );
      
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" tickFormatter={formatCurrency} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="revenue"
              stackId="1"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.3}
              name="Revenue"
            />
            <Area
              type="monotone"
              dataKey="subscriptions"
              stackId="2"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.3}
              name="Subscriptions"
            />
          </AreaChart>
        );
      
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis yAxisId="left" stroke="#6b7280" tickFormatter={formatCurrency} />
            <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar yAxisId="left" dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[4, 4, 0, 0]} />
            <Bar yAxisId="right" dataKey="subscriptions" fill="#10b981" name="New Subscriptions" radius={[4, 4, 0, 0]} />
          </BarChart>
        );
      
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Revenue Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Monthly revenue and subscription trends</p>
        </div>
        
        <div className="flex items-center space-x-3 mt-3 sm:mt-0">
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="6months">Last 6 Months</option>
            <option value="12months">Last 12 Months</option>
            <option value="all">All Time</option>
          </select>
          
          {/* Chart Type Selector */}
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            {(['area', 'line', 'bar'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setChartType(type)}
                className={`px-3 py-1 text-sm capitalize transition ${
                  chartType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
          <p className="text-sm text-blue-600 font-medium">Total Revenue</p>
          <p className="text-2xl font-bold text-blue-900">{formatCurrency(totalRevenue)}</p>
          <p className="text-xs text-blue-600 mt-1">Last {timeRange === '6months' ? '6' : timeRange === '12months' ? '12' : '12'} months</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
          <p className="text-sm text-green-600 font-medium">Monthly Growth</p>
          <p className={`text-2xl font-bold ${growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {growth >= 0 ? '+' : ''}{growth.toFixed(1)}%
          </p>
          <p className="text-xs text-green-600 mt-1">Compared to last month</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
          <p className="text-sm text-purple-600 font-medium">Average Monthly Revenue</p>
          <p className="text-2xl font-bold text-purple-900">
            {formatCurrency(totalRevenue / (timeRange === '6months' ? 6 : 12))}
          </p>
          <p className="text-xs text-purple-600 mt-1">Monthly average</p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {/* Export Button */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => {
            // Export data as CSV
            const csv = [
              ['Month', 'Revenue', 'Subscriptions', 'Clicks'],
              ...data.map(item => [item.month, item.revenue, item.subscriptions, item.clicks])
            ].map(row => row.join(',')).join('\n');
            
            const blob = new Blob([csv], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `revenue-data-${new Date().toISOString()}.csv`;
            a.click();
            URL.revokeObjectURL(url);
          }}
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Data</span>
        </button>
      </div>
    </div>
  );
}
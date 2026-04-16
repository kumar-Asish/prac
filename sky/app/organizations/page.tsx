// app/organizations/page.tsx
'use client';

import { useState, useEffect } from 'react';
import SearchFilter from '../components/common/SearchFilter';
import DataTable from '../components/common/DataTable';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Button from '../components/common/Button';
import { useToast } from '../components/common/ToastContext';

interface Organization {
  id: string;
  name: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  size: string;
  status: 'active' | 'inactive' | 'suspended';
  plan: 'free' | 'pro' | 'enterprise';
  totalUsers: number;
  totalLinks: number;
  totalClicks: number;
  createdAt: string;
  address: string;
  city: string;
  country: string;
  subscriptionEndDate: string;
}

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterIndustry, setFilterIndustry] = useState('all');
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showSuspendConfirm, setShowSuspendConfirm] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const fetchOrganizations = async () => {
    setLoading(true);
    try {
      // Simulate API call with dummy data
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const dummyOrganizations: Organization[] = [
        {
          id: 'ORG001',
          name: 'TechCorp Solutions',
          email: 'admin@techcorp.com',
          phone: '+1 (555) 123-4567',
          website: 'https://techcorp.com',
          industry: 'Technology',
          size: '100-500',
          status: 'active',
          plan: 'enterprise',
          totalUsers: 245,
          totalLinks: 1234,
          totalClicks: 45678,
          createdAt: '2023-01-15',
          address: '123 Tech Street',
          city: 'San Francisco',
          country: 'USA',
          subscriptionEndDate: '2024-12-31',
        },
        {
          id: 'ORG002',
          name: 'Marketing Pro',
          email: 'contact@marketingpro.com',
          phone: '+1 (555) 234-5678',
          website: 'https://marketingpro.com',
          industry: 'Marketing',
          size: '50-100',
          status: 'active',
          plan: 'pro',
          totalUsers: 78,
          totalLinks: 892,
          totalClicks: 23456,
          createdAt: '2023-03-20',
          address: '456 Market Ave',
          city: 'New York',
          country: 'USA',
          subscriptionEndDate: '2024-10-15',
        },
        {
          id: 'ORG003',
          name: 'E-Shop Retail',
          email: 'info@eshop.com',
          phone: '+1 (555) 345-6789',
          website: 'https://eshop.com',
          industry: 'E-commerce',
          size: '20-50',
          status: 'active',
          plan: 'pro',
          totalUsers: 34,
          totalLinks: 567,
          totalClicks: 12345,
          createdAt: '2023-06-10',
          address: '789 Commerce Blvd',
          city: 'Los Angeles',
          country: 'USA',
          subscriptionEndDate: '2024-09-30',
        },
        {
          id: 'ORG004',
          name: 'HealthCare Plus',
          email: 'admin@healthcareplus.com',
          phone: '+1 (555) 456-7890',
          website: 'https://healthcareplus.com',
          industry: 'Healthcare',
          size: '500+',
          status: 'active',
          plan: 'enterprise',
          totalUsers: 567,
          totalLinks: 2345,
          totalClicks: 98765,
          createdAt: '2022-11-05',
          address: '321 Medical Drive',
          city: 'Chicago',
          country: 'USA',
          subscriptionEndDate: '2024-11-20',
        },
        {
          id: 'ORG005',
          name: 'EduTech Learning',
          email: 'support@edutech.com',
          phone: '+1 (555) 567-8901',
          website: 'https://edutech.com',
          industry: 'Education',
          size: '100-500',
          status: 'inactive',
          plan: 'free',
          totalUsers: 0,
          totalLinks: 0,
          totalClicks: 0,
          createdAt: '2023-08-01',
          address: '654 Education Road',
          city: 'Boston',
          country: 'USA',
          subscriptionEndDate: '2023-12-31',
        },
        {
          id: 'ORG006',
          name: 'FinTech Innovations',
          email: 'contact@fintech.com',
          phone: '+1 (555) 678-9012',
          website: 'https://fintech.com',
          industry: 'Finance',
          size: '50-100',
          status: 'active',
          plan: 'enterprise',
          totalUsers: 123,
          totalLinks: 1876,
          totalClicks: 54321,
          createdAt: '2023-02-28',
          address: '987 Finance Tower',
          city: 'San Francisco',
          country: 'USA',
          subscriptionEndDate: '2024-12-15',
        },
        {
          id: 'ORG007',
          name: 'Creative Agency',
          email: 'hello@creative.com',
          phone: '+1 (555) 789-0123',
          website: 'https://creative.com',
          industry: 'Design',
          size: '20-50',
          status: 'active',
          plan: 'pro',
          totalUsers: 45,
          totalLinks: 734,
          totalClicks: 18765,
          createdAt: '2023-04-18',
          address: '147 Creative Lane',
          city: 'Austin',
          country: 'USA',
          subscriptionEndDate: '2024-08-30',
        },
        {
          id: 'ORG008',
          name: 'Logistics Pro',
          email: 'info@logisticspro.com',
          phone: '+1 (555) 890-1234',
          website: 'https://logisticspro.com',
          industry: 'Logistics',
          size: '100-500',
          status: 'suspended',
          plan: 'pro',
          totalUsers: 0,
          totalLinks: 0,
          totalClicks: 0,
          createdAt: '2023-05-22',
          address: '258 Transport Way',
          city: 'Dallas',
          country: 'USA',
          subscriptionEndDate: '2024-01-15',
        },
        {
          id: 'ORG009',
          name: 'Real Estate Hub',
          email: 'admin@realestate.com',
          phone: '+1 (555) 901-2345',
          website: 'https://realestate.com',
          industry: 'Real Estate',
          size: '50-100',
          status: 'active',
          plan: 'pro',
          totalUsers: 67,
          totalLinks: 945,
          totalClicks: 27890,
          createdAt: '2023-07-14',
          address: '369 Property Plaza',
          city: 'Miami',
          country: 'USA',
          subscriptionEndDate: '2024-11-10',
        },
        {
          id: 'ORG010',
          name: 'StartUp Incubator',
          email: 'contact@startup.com',
          phone: '+1 (555) 012-3456',
          website: 'https://startup.com',
          industry: 'Technology',
          size: '10-20',
          status: 'active',
          plan: 'free',
          totalUsers: 12,
          totalLinks: 234,
          totalClicks: 5678,
          createdAt: '2023-09-30',
          address: '741 Innovation Hub',
          city: 'Seattle',
          country: 'USA',
          subscriptionEndDate: '2024-03-31',
        },
      ];

      setOrganizations(dummyOrganizations);
    } catch (error) {
      console.error('Error fetching organizations:', error);
      showToast('Failed to load organizations', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEditOrganization = async (org: Organization) => {
    setSelectedOrg(org);
    setShowEditModal(true);
  };

  const handleUpdateOrganization = async (updatedData: Partial<Organization>) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setOrganizations(prev => prev.map(org => 
        org.id === selectedOrg?.id ? { ...org, ...updatedData } : org
      ));
      
      showToast('Organization updated successfully', 'success');
      setShowEditModal(false);
    } catch (error) {
      showToast('Failed to update organization', 'error');
    }
  };

  const handleDeleteOrganization = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setOrganizations(prev => prev.filter(org => org.id !== selectedOrg?.id));
      showToast('Organization deleted successfully', 'success');
      setShowDeleteConfirm(false);
    } catch (error) {
      showToast('Failed to delete organization', 'error');
    }
  };

  const handleSuspendOrganization = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setOrganizations(prev => prev.map(org => 
        org.id === selectedOrg?.id 
          ? { ...org, status: org.status === 'suspended' ? 'active' : 'suspended' }
          : org
      ));
      
      showToast(`Organization ${selectedOrg?.status === 'suspended' ? 'activated' : 'suspended'} successfully`, 'success');
      setShowSuspendConfirm(false);
    } catch (error) {
      showToast('Failed to update organization status', 'error');
    }
  };

  const handleViewDetails = (org: Organization) => {
    setSelectedOrg(org);
    setShowDetailsModal(true);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      suspended: 'bg-red-100 text-red-800',
    };
    return styles[status as keyof typeof styles] || styles.inactive;
  };

  const getPlanBadge = (plan: string) => {
    const styles = {
      free: 'bg-gray-100 text-gray-800',
      pro: 'bg-blue-100 text-blue-800',
      enterprise: 'bg-purple-100 text-purple-800',
    };
    return styles[plan as keyof typeof styles] || styles.free;
  };

  const columns = [
    {
      key: 'name',
      label: 'Organization',
      sortable: true,
      render: (value: string, row: Organization) => (
        <div>
          <p className="font-medium text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'industry',
      label: 'Industry',
      sortable: true,
    },
    {
      key: 'plan',
      label: 'Plan',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPlanBadge(value)}`}>
          {value.toUpperCase()}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(value)}`}>
          {value.toUpperCase()}
        </span>
      ),
    },
    {
      key: 'totalUsers',
      label: 'Users',
      sortable: true,
    },
    {
      key: 'totalLinks',
      label: 'Links',
      sortable: true,
    },
    {
      key: 'totalClicks',
      label: 'Clicks',
      sortable: true,
      render: (value: number) => value.toLocaleString(),
    },
    {
      key: 'subscriptionEndDate',
      label: 'Subscription End',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ];

  const actions = [
    {
      label: 'View',
      onClick: handleViewDetails,
      className: 'text-blue-600 hover:text-blue-800',
      icon: '👁️',
    },
    {
      label: 'Edit',
      onClick: handleEditOrganization,
      className: 'text-green-600 hover:text-green-800',
      icon: '✏️',
    },
    {
      label: 'Suspend',
      onClick: (org: Organization) => {
        setSelectedOrg(org);
        setShowSuspendConfirm(true);
      },
      className: 'text-orange-600 hover:text-orange-800',
      icon: '🚫',
    },
    {
      label: 'Delete',
      onClick: (org: Organization) => {
        setSelectedOrg(org);
        setShowDeleteConfirm(true);
      },
      className: 'text-red-600 hover:text-red-800',
      icon: '🗑️',
    },
  ];

  const filteredOrganizations = organizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || org.status === filterStatus;
    const matchesPlan = filterPlan === 'all' || org.plan === filterPlan;
    const matchesIndustry = filterIndustry === 'all' || org.industry === filterIndustry;
    return matchesSearch && matchesStatus && matchesPlan && matchesIndustry;
  });

  // Get unique industries for filter
  const industries = ['all', ...new Set(organizations.map(org => org.industry))];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading organizations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Organizations</h1>
          <p className="text-gray-600 mt-1">Manage all organizations on the platform</p>
        </div>
        <Button
          onClick={() => {
            // Handle create organization
            showToast('Create organization feature coming soon', 'info');
          }}
          icon="➕"
        >
          Add Organization
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Organizations</p>
              <p className="text-2xl font-bold text-gray-800">{organizations.length}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              🏢
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Orgs</p>
              <p className="text-2xl font-bold text-green-600">
                {organizations.filter(o => o.status === 'active').length}
              </p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              ✅
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-2xl font-bold text-gray-800">
                {organizations.reduce((sum, org) => sum + org.totalUsers, 0).toLocaleString()}
              </p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              👥
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-800">
                ${(organizations.filter(o => o.plan !== 'free').length * 99).toLocaleString()}
              </p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
              💰
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'Status',
            options: [
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'suspended', label: 'Suspended' },
            ],
            value: filterStatus,
            onChange: setFilterStatus,
          },
          {
            label: 'Plan',
            options: [
              { value: 'all', label: 'All Plans' },
              { value: 'free', label: 'Free' },
              { value: 'pro', label: 'Pro' },
              { value: 'enterprise', label: 'Enterprise' },
            ],
            value: filterPlan,
            onChange: setFilterPlan,
          },
          {
            label: 'Industry',
            options: industries.map(industry => ({
              value: industry,
              label: industry === 'all' ? 'All Industries' : industry,
            })),
            value: filterIndustry,
            onChange: setFilterIndustry,
          },
        ]}
      />

      {/* Organizations Table */}
      <DataTable
        columns={columns}
        data={filteredOrganizations}
        actions={actions}
        loading={loading}
        onRowClick={handleViewDetails}
        itemsPerPage={10}
      />

      {/* Organization Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Organization Details"
        size="lg"
      >
        {selectedOrg && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-500">Organization Name</label>
                <p className="text-sm font-medium text-gray-900 mt-1">{selectedOrg.name}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Email</label>
                <p className="text-sm text-gray-900 mt-1">{selectedOrg.email}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Phone</label>
                <p className="text-sm text-gray-900 mt-1">{selectedOrg.phone}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Website</label>
                <p className="text-sm text-blue-600 mt-1">
                  <a href={selectedOrg.website} target="_blank" rel="noopener noreferrer">
                    {selectedOrg.website}
                  </a>
                </p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Industry</label>
                <p className="text-sm text-gray-900 mt-1">{selectedOrg.industry}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Company Size</label>
                <p className="text-sm text-gray-900 mt-1">{selectedOrg.size} employees</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Plan</label>
                <p className="mt-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPlanBadge(selectedOrg.plan)}`}>
                    {selectedOrg.plan.toUpperCase()}
                  </span>
                </p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Status</label>
                <p className="mt-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(selectedOrg.status)}`}>
                    {selectedOrg.status.toUpperCase()}
                  </span>
                </p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Total Users</label>
                <p className="text-sm text-gray-900 mt-1">{selectedOrg.totalUsers}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Total Links</label>
                <p className="text-sm text-gray-900 mt-1">{selectedOrg.totalLinks}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Total Clicks</label>
                <p className="text-sm text-gray-900 mt-1">{selectedOrg.totalClicks.toLocaleString()}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Created At</label>
                <p className="text-sm text-gray-900 mt-1">
                  {new Date(selectedOrg.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            <div>
              <label className="text-xs font-medium text-gray-500">Address</label>
              <p className="text-sm text-gray-900 mt-1">{selectedOrg.address}</p>
              <p className="text-sm text-gray-900">{selectedOrg.city}, {selectedOrg.country}</p>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
                Close
              </Button>
              <Button onClick={() => {
                setShowDetailsModal(false);
                handleEditOrganization(selectedOrg);
              }}>
                Edit Organization
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Organization Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Organization"
        size="lg"
      >
        {selectedOrg && (
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            handleUpdateOrganization({
              name: formData.get('name') as string,
              email: formData.get('email') as string,
              phone: formData.get('phone') as string,
              industry: formData.get('industry') as string,
              size: formData.get('size') as string,
              plan: formData.get('plan') as 'free' | 'pro' | 'enterprise',
              address: formData.get('address') as string,
              city: formData.get('city') as string,
              country: formData.get('country') as string,
            });
          }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Organization Name
                </label>
                <input
                  type="text"
                  name="name"
                  defaultValue={selectedOrg.name}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  defaultValue={selectedOrg.email}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  defaultValue={selectedOrg.phone}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Industry
                </label>
                <select
                  name="industry"
                  defaultValue={selectedOrg.industry}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Technology">Technology</option>
                  <option value="Marketing">Marketing</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education">Education</option>
                  <option value="Finance">Finance</option>
                  <option value="Design">Design</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Real Estate">Real Estate</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Size
                </label>
                <select
                  name="size"
                  defaultValue={selectedOrg.size}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1-10">1-10 employees</option>
                  <option value="10-20">10-20 employees</option>
                  <option value="20-50">20-50 employees</option>
                  <option value="50-100">50-100 employees</option>
                  <option value="100-500">100-500 employees</option>
                  <option value="500+">500+ employees</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Plan
                </label>
                <select
                  name="plan"
                  defaultValue={selectedOrg.plan}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="free">Free</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  defaultValue={selectedOrg.address}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  defaultValue={selectedOrg.city}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  defaultValue={selectedOrg.country}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setShowEditModal(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteOrganization}
        title="Delete Organization"
        message={`Are you sure you want to delete "${selectedOrg?.name}"? This action cannot be undone and will remove all associated data.`}
        type="danger"
        confirmText="Delete"
      />

      <ConfirmDialog
        isOpen={showSuspendConfirm}
        onClose={() => setShowSuspendConfirm(false)}
        onConfirm={handleSuspendOrganization}
        title={selectedOrg?.status === 'suspended' ? "Activate Organization" : "Suspend Organization"}
        message={selectedOrg?.status === 'suspended' 
          ? `Are you sure you want to activate "${selectedOrg?.name}"?`
          : `Are you sure you want to suspend "${selectedOrg?.name}"? This will prevent them from accessing their account.`
        }
        type="warning"
        confirmText={selectedOrg?.status === 'suspended' ? "Activate" : "Suspend"}
      />
    </div>
  );
}
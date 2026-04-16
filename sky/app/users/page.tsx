// app/users/page.tsx
'use client';

import { useState, useEffect } from 'react';

import DataTable from '../components/common/DataTable';
import Modal from '../components/common/Modal';
import SearchFilter from '../components/common/SearchFilter';

interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'banned';
  type: 'free' | 'paid';
  createdAt: string;
  linksCount: number;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showBanModal, setShowBanModal] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBanUser = async (userId: string) => {
    try {
      await fetch(`/api/users/${userId}/ban`, { method: 'POST' });
      fetchUsers(); // Refresh users list
      setShowBanModal(false);
    } catch (error) {
      console.error('Error banning user:', error);
    }
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'type', label: 'Type', render: (value: string) => (
      <span className={`px-2 py-1 rounded-full text-xs ${
        value === 'paid' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
      }`}>
        {value}
      </span>
    )},
    { key: 'status', label: 'Status', render: (value: string) => (
      <span className={`px-2 py-1 rounded-full text-xs ${
        value === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
      }`}>
        {value}
      </span>
    )},
    { key: 'linksCount', label: 'Links', sortable: true },
    { key: 'createdAt', label: 'Joined', render: (value: string) => new Date(value).toLocaleDateString() },
  ];

  const actions = [
    {
      label: 'Edit',
      onClick: (user: User) => console.log('Edit user:', user),
      className: 'text-blue-600 hover:text-blue-800',
    },
    {
      label: 'Ban',
      onClick: (user: User) => {
        setSelectedUser(user);
        setShowBanModal(true);
      },
      className: 'text-red-600 hover:text-red-800',
    },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || user.type === filterType;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
          <p className="text-gray-600">Manage all platform users</p>
        </div>
      </div>

      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'User Type',
            options: [
              { value: 'all', label: 'All Types' },
              { value: 'free', label: 'Free' },
              { value: 'paid', label: 'Paid' },
            ],
            value: filterType,
            onChange: setFilterType,
          },
          {
            label: 'Status',
            options: [
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'banned', label: 'Banned' },
            ],
            value: filterStatus,
            onChange: setFilterStatus,
          },
        ]}
      />

      <DataTable
        columns={columns}
        data={filteredUsers}
        actions={actions}
        loading={loading}
      />

      <Modal
        isOpen={showBanModal}
        onClose={() => setShowBanModal(false)}
        title="Ban User"
      >
        <div className="space-y-4">
          <p>Are you sure you want to ban {selectedUser?.name}?</p>
          <p className="text-sm text-gray-500">This action can be reversed later.</p>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowBanModal(false)}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={() => handleBanUser(selectedUser!.id)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Ban User
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
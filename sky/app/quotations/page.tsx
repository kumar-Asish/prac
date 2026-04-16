// // app/quotations/page.tsx
// 'use client';

// import { useState, useEffect } from 'react';
// import { useToast } from '../components/common/ToastContext';
// import Button from '../components/common/Button';
// import SearchFilter from '../components/common/SearchFilter';
// import DataTable from '../components/common/DataTable';
// import Modal from '../components/common/Modal';
// import ConfirmDialog from '../components/common/ConfirmDialog';
// import Badge from '../components/common/Badge';


// interface Quotation {
//   id: string;
//   quotationNumber: string;
//   organizationName: string;
//   organizationId: string;
//   contactPerson: string;
//   email: string;
//   phone: string;
//   title: string;
//   description: string;
//   amount: number;
//   currency: string;
//   status: 'pending' | 'approved' | 'rejected' | 'expired' | 'sent';
//   priority: 'low' | 'medium' | 'high' | 'urgent';
//   items: QuotationItem[];
//   createdAt: string;
//   validUntil: string;
//   sentAt?: string;
//   approvedAt?: string;
//   rejectedAt?: string;
//   rejectedReason?: string;
//   notes?: string;
//   attachments?: string[];
// }

// interface QuotationItem {
//   id: string;
//   name: string;
//   description: string;
//   quantity: number;
//   unitPrice: number;
//   total: number;
// }

// export default function QuotationsPage() {
//   const [quotations, setQuotations] = useState<Quotation[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [filterPriority, setFilterPriority] = useState('all');
//   const [dateRange, setDateRange] = useState({ start: '', end: '' });
//   const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);
//   const [showDetailsModal, setShowDetailsModal] = useState(false);
//   const [showApproveConfirm, setShowApproveConfirm] = useState(false);
//   const [showRejectConfirm, setShowRejectConfirm] = useState(false);
//   const [rejectReason, setRejectReason] = useState('');
//   const [showSendConfirm, setShowSendConfirm] = useState(false);
//   const [stats, setStats] = useState({
//     total: 0,
//     pending: 0,
//     approved: 0,
//     rejected: 0,
//     totalAmount: 0,
//   });

//   const { showSuccess, showError, showInfo, showWarning } = useToast();

//   useEffect(() => {
//     fetchQuotations();
//   }, []);

//   const fetchQuotations = async () => {
//     setLoading(true);
//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 800));

//       const dummyQuotations: Quotation[] = [
//         {
//           id: '1',
//           quotationNumber: 'QT-2024-001',
//           organizationName: 'TechCorp Solutions',
//           organizationId: 'ORG001',
//           contactPerson: 'John Smith',
//           email: 'john@techcorp.com',
//           phone: '+1 (555) 123-4567',
//           title: 'Enterprise Software License',
//           description: 'Annual enterprise license for 500 users with premium support',
//           amount: 49999,
//           currency: 'USD',
//           status: 'pending',
//           priority: 'high',
//           items: [
//             {
//               id: '1',
//               name: 'Enterprise License',
//               description: '500 user licenses',
//               quantity: 500,
//               unitPrice: 99.99,
//               total: 49995,
//             },
//             {
//               id: '2',
//               name: 'Premium Support',
//               description: '24/7 priority support',
//               quantity: 1,
//               unitPrice: 4,
//               total: 4,
//             },
//           ],
//           createdAt: '2024-03-15T10:00:00Z',
//           validUntil: '2024-04-15T23:59:59Z',
//           notes: 'Client requires custom integration',
//         },
//         {
//           id: '2',
//           quotationNumber: 'QT-2024-002',
//           organizationName: 'Marketing Pro',
//           organizationId: 'ORG002',
//           contactPerson: 'Sarah Johnson',
//           email: 'sarah@marketingpro.com',
//           phone: '+1 (555) 234-5678',
//           title: 'Marketing Analytics Package',
//           description: 'Advanced analytics and reporting tools for marketing team',
//           amount: 12500,
//           currency: 'USD',
//           status: 'approved',
//           priority: 'medium',
//           items: [
//             {
//               id: '1',
//               name: 'Analytics Pro',
//               description: 'Advanced analytics dashboard',
//               quantity: 1,
//               unitPrice: 10000,
//               total: 10000,
//             },
//             {
//               id: '2',
//               name: 'Team Training',
//               description: 'Onboarding and training session',
//               quantity: 1,
//               unitPrice: 2500,
//               total: 2500,
//             },
//           ],
//           createdAt: '2024-03-10T14:30:00Z',
//           validUntil: '2024-04-10T23:59:59Z',
//           sentAt: '2024-03-11T09:00:00Z',
//           approvedAt: '2024-03-12T15:45:00Z',
//         },
//         {
//           id: '3',
//           quotationNumber: 'QT-2024-003',
//           organizationName: 'E-Shop Retail',
//           organizationId: 'ORG003',
//           contactPerson: 'Mike Brown',
//           email: 'mike@eshop.com',
//           phone: '+1 (555) 345-6789',
//           title: 'E-commerce Integration',
//           description: 'API integration for e-commerce platform',
//           amount: 8750,
//           currency: 'USD',
//           status: 'rejected',
//           priority: 'low',
//           items: [
//             {
//               id: '1',
//               name: 'API Development',
//               description: 'Custom API integration',
//               quantity: 40,
//               unitPrice: 150,
//               total: 6000,
//             },
//             {
//               id: '2',
//               name: 'Testing & QA',
//               description: 'Quality assurance',
//               quantity: 20,
//               unitPrice: 100,
//               total: 2000,
//             },
//             {
//               id: '3',
//               name: 'Documentation',
//               description: 'API documentation',
//               quantity: 1,
//               unitPrice: 750,
//               total: 750,
//             },
//           ],
//           createdAt: '2024-03-05T09:15:00Z',
//           validUntil: '2024-04-05T23:59:59Z',
//           sentAt: '2024-03-06T11:00:00Z',
//           rejectedAt: '2024-03-08T16:20:00Z',
//           rejectedReason: 'Budget constraints - client decided to postpone',
//         },
//         {
//           id: '4',
//           quotationNumber: 'QT-2024-004',
//           organizationName: 'HealthCare Plus',
//           organizationId: 'ORG004',
//           contactPerson: 'Emily Davis',
//           email: 'emily@healthcareplus.com',
//           phone: '+1 (555) 456-7890',
//           title: 'HIPAA Compliance Package',
//           description: 'Secure healthcare data management system',
//           amount: 75000,
//           currency: 'USD',
//           status: 'pending',
//           priority: 'urgent',
//           items: [
//             {
//               id: '1',
//               name: 'Compliance Setup',
//               description: 'HIPAA compliant infrastructure',
//               quantity: 1,
//               unitPrice: 50000,
//               total: 50000,
//             },
//             {
//               id: '2',
//               name: 'Security Audit',
//               description: 'Comprehensive security audit',
//               quantity: 1,
//               unitPrice: 15000,
//               total: 15000,
//             },
//             {
//               id: '3',
//               name: 'Staff Training',
//               description: 'Compliance training for staff',
//               quantity: 10,
//               unitPrice: 1000,
//               total: 10000,
//             },
//           ],
//           createdAt: '2024-03-18T11:45:00Z',
//           validUntil: '2024-04-18T23:59:59Z',
//           notes: 'Urgent - requires completion by end of month',
//         },
//         {
//           id: '5',
//           quotationNumber: 'QT-2024-005',
//           organizationName: 'FinTech Innovations',
//           organizationId: 'ORG006',
//           contactPerson: 'David Wilson',
//           email: 'david@fintech.com',
//           phone: '+1 (555) 678-9012',
//           title: 'Blockchain Integration',
//           description: 'Blockchain-based transaction system',
//           amount: 125000,
//           currency: 'USD',
//           status: 'sent',
//           priority: 'high',
//           items: [
//             {
//               id: '1',
//               name: 'Smart Contract Dev',
//               description: 'Custom smart contracts',
//               quantity: 1,
//               unitPrice: 75000,
//               total: 75000,
//             },
//             {
//               id: '2',
//               name: 'Integration',
//               description: 'System integration',
//               quantity: 1,
//               unitPrice: 35000,
//               total: 35000,
//             },
//             {
//               id: '3',
//               name: 'Security Audit',
//               description: 'Blockchain security audit',
//               quantity: 1,
//               unitPrice: 15000,
//               total: 15000,
//             },
//           ],
//           createdAt: '2024-03-12T08:00:00Z',
//           validUntil: '2024-04-12T23:59:59Z',
//           sentAt: '2024-03-13T10:30:00Z',
//         },
//         {
//           id: '6',
//           quotationNumber: 'QT-2024-006',
//           organizationName: 'Creative Agency',
//           organizationId: 'ORG007',
//           contactPerson: 'Lisa Anderson',
//           email: 'lisa@creative.com',
//           phone: '+1 (555) 789-0123',
//           title: 'Creative Suite License',
//           description: 'Design and creative tools license',
//           amount: 3200,
//           currency: 'USD',
//           status: 'expired',
//           priority: 'low',
//           items: [
//             {
//               id: '1',
//               name: 'Design Suite Pro',
//               description: 'Annual license',
//               quantity: 8,
//               unitPrice: 400,
//               total: 3200,
//             },
//           ],
//           createdAt: '2024-02-01T09:00:00Z',
//           validUntil: '2024-03-01T23:59:59Z',
//           sentAt: '2024-02-02T14:00:00Z',
//         },
//         {
//           id: '7',
//           quotationNumber: 'QT-2024-007',
//           organizationName: 'Logistics Pro',
//           organizationId: 'ORG008',
//           contactPerson: 'Robert Taylor',
//           email: 'robert@logisticspro.com',
//           phone: '+1 (555) 890-1234',
//           title: 'Fleet Management System',
//           description: 'Real-time fleet tracking and management',
//           amount: 45000,
//           currency: 'USD',
//           status: 'pending',
//           priority: 'medium',
//           items: [
//             {
//               id: '1',
//               name: 'Tracking Software',
//               description: 'Fleet tracking system',
//               quantity: 1,
//               unitPrice: 25000,
//               total: 25000,
//             },
//             {
//               id: '2',
//               name: 'Hardware',
//               description: 'GPS devices for 50 vehicles',
//               quantity: 50,
//               unitPrice: 400,
//               total: 20000,
//             },
//           ],
//           createdAt: '2024-03-20T13:30:00Z',
//           validUntil: '2024-04-20T23:59:59Z',
//         },
//       ];

//       setQuotations(dummyQuotations);

//       // Calculate stats
//       const total = dummyQuotations.length;
//       const pending = dummyQuotations.filter(q => q.status === 'pending').length;
//       const approved = dummyQuotations.filter(q => q.status === 'approved').length;
//       const rejected = dummyQuotations.filter(q => q.status === 'rejected').length;
//       const totalAmount = dummyQuotations.reduce((sum, q) => sum + q.amount, 0);

//       setStats({ total, pending, approved, rejected, totalAmount });

//     } catch (error) {
//       console.error('Error fetching quotations:', error);
//       showError('Failed to load quotations');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleApproveQuotation = async () => {
//     if (!selectedQuotation) return;

//     try {
//       await new Promise(resolve => setTimeout(resolve, 500));

//       setQuotations(prev => prev.map(q =>
//         q.id === selectedQuotation.id
//           ? { ...q, status: 'approved', approvedAt: new Date().toISOString() }
//           : q
//       ));

//       showSuccess(`Quotation ${selectedQuotation.quotationNumber} approved successfully`);
//       setShowApproveConfirm(false);
//       setSelectedQuotation(null);
//     } catch (error) {
//       showError('Failed to approve quotation');
//     }
//   };

//   const handleRejectQuotation = async () => {
//     if (!selectedQuotation) return;

//     try {
//       await new Promise(resolve => setTimeout(resolve, 500));

//       setQuotations(prev => prev.map(q =>
//         q.id === selectedQuotation.id
//           ? { ...q, status: 'rejected', rejectedAt: new Date().toISOString(), rejectedReason: rejectReason }
//           : q
//       ));

//       showWarning(`Quotation ${selectedQuotation.quotationNumber} rejected`);
//       setShowRejectConfirm(false);
//       setRejectReason('');
//       setSelectedQuotation(null);
//     } catch (error) {
//       showError('Failed to reject quotation');
//     }
//   };

//   const handleSendQuotation = async () => {
//     if (!selectedQuotation) return;

//     try {
//       await new Promise(resolve => setTimeout(resolve, 500));

//       setQuotations(prev => prev.map(q =>
//         q.id === selectedQuotation.id
//           ? { ...q, status: 'sent', sentAt: new Date().toISOString() }
//           : q
//       ));

//       showInfo(`Quotation ${selectedQuotation.quotationNumber} sent to client`);
//       setShowSendConfirm(false);
//       setSelectedQuotation(null);
//     } catch (error) {
//       showError('Failed to send quotation');
//     }
//   };

//   const getStatusBadge = (status: string) => {
//     const variants = {
//       pending: { variant: 'warning' as const, label: 'Pending' },
//       approved: { variant: 'success' as const, label: 'Approved' },
//       rejected: { variant: 'danger' as const, label: 'Rejected' },
//       expired: { variant: 'gray' as const, label: 'Expired' },
//       sent: { variant: 'info' as const, label: 'Sent' },
//     };
//     const config = variants[status as keyof typeof variants] || variants.pending;
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const getPriorityBadge = (priority: string) => {
//     const variants = {
//       low: { variant: 'gray' as const, label: 'Low' },
//       medium: { variant: 'info' as const, label: 'Medium' },
//       high: { variant: 'warning' as const, label: 'High' },
//       urgent: { variant: 'danger' as const, label: 'Urgent' },
//     };
//     const config = variants[priority as keyof typeof variants] || variants.medium;
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const formatCurrency = (amount: number, currency: string = 'USD') => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: currency,
//     }).format(amount);
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//     });
//   };

//   const isExpired = (validUntil: string) => {
//     return new Date(validUntil) < new Date();
//   };

//   const columns = [
//     {
//       key: 'quotationNumber',
//       label: 'Quote #',
//       sortable: true,
//       render: (value: string, row: Quotation) => (
//         <div>
//           <p className="font-medium text-gray-900">{value}</p>
//           <p className="text-xs text-gray-500">{formatDate(row.createdAt)}</p>
//         </div>
//       ),
//     },
//     {
//       key: 'organizationName',
//       label: 'Organization',
//       sortable: true,
//     },
//     {
//       key: 'title',
//       label: 'Title',
//       sortable: true,
//     },
//     {
//       key: 'amount',
//       label: 'Amount',
//       sortable: true,
//       render: (value: number, row: Quotation) => (
//         <span className="font-medium">{formatCurrency(value, row.currency)}</span>
//       ),
//     },
//     {
//       key: 'priority',
//       label: 'Priority',
//       render: (value: string) => getPriorityBadge(value),
//     },
//     {
//       key: 'status',
//       label: 'Status',
//       render: (value: string, row: Quotation) => (
//         <div className="space-y-1">
//           {getStatusBadge(value)}
//           {isExpired(row.validUntil) && value === 'pending' && (
//             <div className="text-xs text-red-600">Expired</div>
//           )}
//         </div>
//       ),
//     },
//     {
//       key: 'validUntil',
//       label: 'Valid Until',
//       sortable: true,
//       render: (value: string) => (
//         <div className="text-sm">
//           {formatDate(value)}
//           {isExpired(value) && (
//             <div className="text-xs text-red-600">Expired</div>
//           )}
//         </div>
//       ),
//     },
//   ];

//   const actions = [
//     {
//       label: 'View',
//       onClick: (quotation: Quotation) => {
//         setSelectedQuotation(quotation);
//         setShowDetailsModal(true);
//       },
//       className: 'text-blue-600 hover:text-blue-800',
//       icon: '👁️',
//     },
//     {
//       label: 'Send',
//       onClick: (quotation: Quotation) => {
//         if (quotation.status === 'pending') {
//           setSelectedQuotation(quotation);
//           setShowSendConfirm(true);
//         }
//       },
//       className: 'text-green-600 hover:text-green-800',
//       icon: '📧',
//       show: (quotation: Quotation) => quotation.status === 'pending',
//     },
//     {
//       label: 'Approve',
//       onClick: (quotation: Quotation) => {
//         if (quotation.status === 'pending' || quotation.status === 'sent') {
//           setSelectedQuotation(quotation);
//           setShowApproveConfirm(true);
//         }
//       },
//       className: 'text-indigo-600 hover:text-indigo-800',
//       icon: '✅',
//       show: (quotation: Quotation) => quotation.status === 'pending' || quotation.status === 'sent',
//     },
//     {
//       label: 'Reject',
//       onClick: (quotation: Quotation) => {
//         if (quotation.status === 'pending' || quotation.status === 'sent') {
//           setSelectedQuotation(quotation);
//           setShowRejectConfirm(true);
//         }
//       },
//       className: 'text-red-600 hover:text-red-800',
//       icon: '❌',
//       show: (quotation: Quotation) => quotation.status === 'pending' || quotation.status === 'sent',
//     },
//   ];

//   const filteredQuotations = quotations.filter(q => {
//     const matchesSearch = 
//       q.quotationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       q.organizationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       q.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesStatus = filterStatus === 'all' || q.status === filterStatus;
//     const matchesPriority = filterPriority === 'all' || q.priority === filterPriority;
    
//     const matchesDateRange = (!dateRange.start || new Date(q.createdAt) >= new Date(dateRange.start)) &&
//                               (!dateRange.end || new Date(q.createdAt) <= new Date(dateRange.end));
    
//     return matchesSearch && matchesStatus && matchesPriority && matchesDateRange;
//   });

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">Quotations</h1>
//           <p className="text-gray-600 mt-1">Manage and track all quotations</p>
//         </div>
//         <Button
//           onClick={() => {
//             showInfo('Create quotation feature coming soon', 'Info');
//           }}
//           icon="➕"
//         >
//           Create Quotation
//         </Button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//         <div className="bg-white rounded-xl shadow-sm p-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-500">Total Quotes</p>
//               <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
//             </div>
//             <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
//               📄
//             </div>
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow-sm p-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-500">Pending</p>
//               <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
//             </div>
//             <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
//               ⏳
//             </div>
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow-sm p-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-500">Approved</p>
//               <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
//             </div>
//             <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
//               ✅
//             </div>
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow-sm p-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-500">Rejected</p>
//               <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
//             </div>
//             <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600">
//               ❌
//             </div>
//           </div>
//         </div>
//         <div className="bg-white rounded-xl shadow-sm p-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-500">Total Value</p>
//               <p className="text-2xl font-bold text-purple-600">{formatCurrency(stats.totalAmount)}</p>
//             </div>
//             <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
//               💰
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Search and Filters */}
//       <SearchFilter
//         searchTerm={searchTerm}
//         onSearchChange={setSearchTerm}
//         filters={[
//           {
//             label: 'Status',
//             options: [
//               { value: 'all', label: 'All Status' },
//               { value: 'pending', label: 'Pending' },
//               { value: 'sent', label: 'Sent' },
//               { value: 'approved', label: 'Approved' },
//               { value: 'rejected', label: 'Rejected' },
//               { value: 'expired', label: 'Expired' },
//             ],
//             value: filterStatus,
//             onChange: setFilterStatus,
//           },
//           {
//             label: 'Priority',
//             options: [
//               { value: 'all', label: 'All Priorities' },
//               { value: 'low', label: 'Low' },
//               { value: 'medium', label: 'Medium' },
//               { value: 'high', label: 'High' },
//               { value: 'urgent', label: 'Urgent' },
//             ],
//             value: filterPriority,
//             onChange: setFilterPriority,
//           },
//         ]}
//       />

//       {/* Date Range Filter */}
//       <div className="bg-white rounded-xl shadow-sm p-4">
//         <div className="flex flex-wrap gap-4 items-end">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               From Date
//             </label>
//             <input
//               type="date"
//               value={dateRange.start}
//               onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
//               className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               To Date
//             </label>
//             <input
//               type="date"
//               value={dateRange.end}
//               onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
//               className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//           <Button
//             variant="outline"
//             onClick={() => setDateRange({ start: '', end: '' })}
//           >
//             Clear Dates
//           </Button>
//         </div>
//       </div>

//       {/* Quotations Table */}
//       <DataTable
//         columns={columns}
//         data={filteredQuotations}
//         actions={actions}
//         loading={loading}
//         onRowClick={(quotation) => {
//           setSelectedQuotation(quotation);
//           setShowDetailsModal(true);
//         }}
//         itemsPerPage={10}
//       />

//       {/* Quotation Details Modal */}
//       <Modal
//         isOpen={showDetailsModal}
//         onClose={() => {
//           setShowDetailsModal(false);
//           setSelectedQuotation(null);
//         }}
//         title="Quotation Details"
//         size="xl"
//       >
//         {selectedQuotation && (
//           <div className="space-y-6">
//             {/* Header */}
//             <div className="flex justify-between items-start">
//               <div>
//                 <h3 className="text-lg font-semibold text-gray-900">
//                   {selectedQuotation.quotationNumber}
//                 </h3>
//                 <p className="text-sm text-gray-500">
//                   Created: {formatDate(selectedQuotation.createdAt)}
//                 </p>
//               </div>
//               <div className="text-right">
//                 <div className="mb-1">{getStatusBadge(selectedQuotation.status)}</div>
//                 <div>{getPriorityBadge(selectedQuotation.priority)}</div>
//               </div>
//             </div>

//             {/* Organization Info */}
//             <div className="border-t pt-4">
//               <h4 className="font-medium text-gray-900 mb-3">Organization Details</h4>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-xs text-gray-500">Organization</p>
//                   <p className="text-sm font-medium">{selectedQuotation.organizationName}</p>
//                 </div>
//                 <div>
//                   <p className="text-xs text-gray-500">Contact Person</p>
//                   <p className="text-sm">{selectedQuotation.contactPerson}</p>
//                 </div>
//                 <div>
//                   <p className="text-xs text-gray-500">Email</p>
//                   <p className="text-sm">{selectedQuotation.email}</p>
//                 </div>
//                 <div>
//                   <p className="text-xs text-gray-500">Phone</p>
//                   <p className="text-sm">{selectedQuotation.phone}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Quotation Details */}
//             <div className="border-t pt-4">
//               <h4 className="font-medium text-gray-900 mb-3">Quotation Details</h4>
//               <div className="space-y-3">
//                 <div>
//                   <p className="text-xs text-gray-500">Title</p>
//                   <p className="text-sm font-medium">{selectedQuotation.title}</p>
//                 </div>
//                 <div>
//                   <p className="text-xs text-gray-500">Description</p>
//                   <p className="text-sm">{selectedQuotation.description}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Items Table */}
//             <div className="border-t pt-4">
//               <h4 className="font-medium text-gray-900 mb-3">Line Items</h4>
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Item</th>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Description</th>
//                       <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Qty</th>
//                       <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Unit Price</th>
//                       <th className="px-4 py-2 text-right text-xs font-medium text-gray-500">Total</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {selectedQuotation.items.map((item) => (
//                       <tr key={item.id}>
//                         <td className="px-4 py-2 text-sm">{item.name}</td>
//                         <td className="px-4 py-2 text-sm text-gray-500">{item.description}</td>
//                         <td className="px-4 py-2 text-sm text-right">{item.quantity}</td>
//                         <td className="px-4 py-2 text-sm text-right">
//                           {formatCurrency(item.unitPrice, selectedQuotation.currency)}
//                         </td>
//                         <td className="px-4 py-2 text-sm text-right font-medium">
//                           {formatCurrency(item.total, selectedQuotation.currency)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   <tfoot className="bg-gray-50">
//                     <tr>
//                       <td colSpan={4} className="px-4 py-2 text-right font-medium">Total:</td>
//                       <td className="px-4 py-2 text-right font-bold">
//                         {formatCurrency(selectedQuotation.amount, selectedQuotation.currency)}
//                       </td>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>

//             {/* Additional Info */}
//             <div className="border-t pt-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-xs text-gray-500">Valid Until</p>
//                   <p className="text-sm">{formatDate(selectedQuotation.validUntil)}</p>
//                 </div>
//                 {selectedQuotation.sentAt && (
//                   <div>
//                     <p className="text-xs text-gray-500">Sent On</p>
//                     <p className="text-sm">{formatDate(selectedQuotation.sentAt)}</p>
//                   </div>
//                 )}
//                 {selectedQuotation.approvedAt && (
//                   <div>
//                     <p className="text-xs text-gray-500">Approved On</p>
//                     <p className="text-sm">{formatDate(selectedQuotation.approvedAt)}</p>
//                   </div>
//                 )}
//                 {selectedQuotation.rejectedReason && (
//                   <div className="col-span-2">
//                     <p className="text-xs text-gray-500">Rejection Reason</p>
//                     <p className="text-sm text-red-600">{selectedQuotation.rejectedReason}</p>
//                   </div>
//                 )}
//                 {selectedQuotation.notes && (
//                   <div className="col-span-2">
//                     <p className="text-xs text-gray-500">Notes</p>
//                     <p className="text-sm">{selectedQuotation.notes}</p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex justify-end space-x-3 pt-4 border-t">
//               <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
//                 Close
//               </Button>
//               {selectedQuotation.status === 'pending' && (
//                 <>
//                   <Button
//                     variant="success"
//                     onClick={() => {
//                       setShowDetailsModal(false);
//                       setShowApproveConfirm(true);
//                     }}
//                   >
//                     Approve
//                   </Button>
//                   <Button
//                     variant="danger"
//                     onClick={() => {
//                       setShowDetailsModal(false);
//                       setShowRejectConfirm(true);
//                     }}
//                   >
//                     Reject
//                   </Button>
//                 </>
//               )}
//             </div>
//           </div>
//         )}
//       </Modal>

//       {/* Confirmation Dialogs */}
//       <ConfirmDialog
//         isOpen={showApproveConfirm}
//         onClose={() => {
//           setShowApproveConfirm(false);
//           setSelectedQuotation(null);
//         }}
//         onConfirm={handleApproveQuotation}
//         title="Approve Quotation"
//         message={`Are you sure you want to approve "${selectedQuotation?.quotationNumber}"? This will mark the quotation as approved and notify the client.`}
//         type="success"
//         confirmText="Approve"
//       />

//       <ConfirmDialog
//         isOpen={showRejectConfirm}
//         onClose={() => {
//           setShowRejectConfirm(false);
//           setRejectReason('');
//           setSelectedQuotation(null);
//         }}
//         onConfirm={handleRejectQuotation}
//         title="Reject Quotation"
//         message={
//           <div className="space-y-3">
//             <p>Are you sure you want to reject "{selectedQuotation?.quotationNumber}"?</p>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Reason for rejection
//               </label>
//               <textarea
//                 value={rejectReason}
//                 onChange={(e) => setRejectReason(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
//                 rows={3}
//                 placeholder="Please provide a reason for rejection..."
//                 required
//               />
//             </div>
//           </div>
//         }
//         type="danger"
//         confirmText="Reject"
//       />

//       <ConfirmDialog
//         isOpen={showSendConfirm}
//         onClose={() => {
//           setShowSendConfirm(false);
//           setSelectedQuotation(null);
//         }}
//         onConfirm={handleSendQuotation}
//         title="Send Quotation"
//         message={`Are you sure you want to send "${selectedQuotation?.quotationNumber}" to the client?`}
//         type="info"
//         confirmText="Send"
//       />
//     </div>
//   );
// }



// app/quotations/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useToast } from '../components/common/ToastContext';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import SearchFilter from '../components/common/SearchFilter';
import DataTable from '../components/common/DataTable';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';


// Types
interface QuotationItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Quotation {
  id: string;
  quotationNumber: string;
  organizationName: string;
  organizationId: string;
  contactPerson: string;
  email: string;
  phone: string;
  title: string;
  description: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected' | 'expired' | 'sent';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  items: QuotationItem[];
  createdAt: string;
  validUntil: string;
  sentAt?: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectedReason?: string;
  notes?: string;
  attachments?: string[];
}

// Main Component
export default function QuotationsPage() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [showRejectConfirm, setShowRejectConfirm] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [showSendConfirm, setShowSendConfirm] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    totalAmount: 0,
  });

  const { showSuccess, showError, showInfo, showWarning } = useToast();

  useEffect(() => {
    fetchQuotations();
  }, []);

  const fetchQuotations = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));

      const dummyQuotations: Quotation[] = [
        {
          id: '1',
          quotationNumber: 'QT-2024-001',
          organizationName: 'TechCorp Solutions',
          organizationId: 'ORG001',
          contactPerson: 'John Smith',
          email: 'john@techcorp.com',
          phone: '+1 (555) 123-4567',
          title: 'Enterprise Software License',
          description: 'Annual enterprise license for 500 users with premium support',
          amount: 49999,
          currency: 'USD',
          status: 'pending',
          priority: 'high',
          items: [
            {
              id: '1',
              name: 'Enterprise License',
              description: '500 user licenses',
              quantity: 500,
              unitPrice: 99.99,
              total: 49995,
            },
            {
              id: '2',
              name: 'Premium Support',
              description: '24/7 priority support',
              quantity: 1,
              unitPrice: 4,
              total: 4,
            },
          ],
          createdAt: '2024-03-15T10:00:00Z',
          validUntil: '2024-04-15T23:59:59Z',
          notes: 'Client requires custom integration',
        },
        {
          id: '2',
          quotationNumber: 'QT-2024-002',
          organizationName: 'Marketing Pro',
          organizationId: 'ORG002',
          contactPerson: 'Sarah Johnson',
          email: 'sarah@marketingpro.com',
          phone: '+1 (555) 234-5678',
          title: 'Marketing Analytics Package',
          description: 'Advanced analytics and reporting tools for marketing team',
          amount: 12500,
          currency: 'USD',
          status: 'approved',
          priority: 'medium',
          items: [
            {
              id: '1',
              name: 'Analytics Pro',
              description: 'Advanced analytics dashboard',
              quantity: 1,
              unitPrice: 10000,
              total: 10000,
            },
            {
              id: '2',
              name: 'Team Training',
              description: 'Onboarding and training session',
              quantity: 1,
              unitPrice: 2500,
              total: 2500,
            },
          ],
          createdAt: '2024-03-10T14:30:00Z',
          validUntil: '2024-04-10T23:59:59Z',
          sentAt: '2024-03-11T09:00:00Z',
          approvedAt: '2024-03-12T15:45:00Z',
        },
        {
          id: '3',
          quotationNumber: 'QT-2024-003',
          organizationName: 'E-Shop Retail',
          organizationId: 'ORG003',
          contactPerson: 'Mike Brown',
          email: 'mike@eshop.com',
          phone: '+1 (555) 345-6789',
          title: 'E-commerce Integration',
          description: 'API integration for e-commerce platform',
          amount: 8750,
          currency: 'USD',
          status: 'rejected',
          priority: 'low',
          items: [
            {
              id: '1',
              name: 'API Development',
              description: 'Custom API integration',
              quantity: 40,
              unitPrice: 150,
              total: 6000,
            },
            {
              id: '2',
              name: 'Testing & QA',
              description: 'Quality assurance',
              quantity: 20,
              unitPrice: 100,
              total: 2000,
            },
            {
              id: '3',
              name: 'Documentation',
              description: 'API documentation',
              quantity: 1,
              unitPrice: 750,
              total: 750,
            },
          ],
          createdAt: '2024-03-05T09:15:00Z',
          validUntil: '2024-04-05T23:59:59Z',
          sentAt: '2024-03-06T11:00:00Z',
          rejectedAt: '2024-03-08T16:20:00Z',
          rejectedReason: 'Budget constraints - client decided to postpone',
        },
        {
          id: '4',
          quotationNumber: 'QT-2024-004',
          organizationName: 'HealthCare Plus',
          organizationId: 'ORG004',
          contactPerson: 'Emily Davis',
          email: 'emily@healthcareplus.com',
          phone: '+1 (555) 456-7890',
          title: 'HIPAA Compliance Package',
          description: 'Secure healthcare data management system',
          amount: 75000,
          currency: 'USD',
          status: 'pending',
          priority: 'urgent',
          items: [
            {
              id: '1',
              name: 'Compliance Setup',
              description: 'HIPAA compliant infrastructure',
              quantity: 1,
              unitPrice: 50000,
              total: 50000,
            },
            {
              id: '2',
              name: 'Security Audit',
              description: 'Comprehensive security audit',
              quantity: 1,
              unitPrice: 15000,
              total: 15000,
            },
            {
              id: '3',
              name: 'Staff Training',
              description: 'Compliance training for staff',
              quantity: 10,
              unitPrice: 1000,
              total: 10000,
            },
          ],
          createdAt: '2024-03-18T11:45:00Z',
          validUntil: '2024-04-18T23:59:59Z',
          notes: 'Urgent - requires completion by end of month',
        },
        {
          id: '5',
          quotationNumber: 'QT-2024-005',
          organizationName: 'FinTech Innovations',
          organizationId: 'ORG006',
          contactPerson: 'David Wilson',
          email: 'david@fintech.com',
          phone: '+1 (555) 678-9012',
          title: 'Blockchain Integration',
          description: 'Blockchain-based transaction system',
          amount: 125000,
          currency: 'USD',
          status: 'sent',
          priority: 'high',
          items: [
            {
              id: '1',
              name: 'Smart Contract Dev',
              description: 'Custom smart contracts',
              quantity: 1,
              unitPrice: 75000,
              total: 75000,
            },
            {
              id: '2',
              name: 'Integration',
              description: 'System integration',
              quantity: 1,
              unitPrice: 35000,
              total: 35000,
            },
            {
              id: '3',
              name: 'Security Audit',
              description: 'Blockchain security audit',
              quantity: 1,
              unitPrice: 15000,
              total: 15000,
            },
          ],
          createdAt: '2024-03-12T08:00:00Z',
          validUntil: '2024-04-12T23:59:59Z',
          sentAt: '2024-03-13T10:30:00Z',
        },
      ];

      setQuotations(dummyQuotations);

      // Calculate stats
      const total = dummyQuotations.length;
      const pending = dummyQuotations.filter(q => q.status === 'pending').length;
      const approved = dummyQuotations.filter(q => q.status === 'approved').length;
      const rejected = dummyQuotations.filter(q => q.status === 'rejected').length;
      const totalAmount = dummyQuotations.reduce((sum, q) => sum + q.amount, 0);

      setStats({ total, pending, approved, rejected, totalAmount });

    } catch (error) {
      console.error('Error fetching quotations:', error);
      showError('Failed to load quotations');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveQuotation = async () => {
    if (!selectedQuotation) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setQuotations(prev => prev.map(q =>
        q.id === selectedQuotation.id
          ? { ...q, status: 'approved', approvedAt: new Date().toISOString() }
          : q
      ));

      showSuccess(`Quotation ${selectedQuotation.quotationNumber} approved successfully`);
      setShowApproveConfirm(false);
      setSelectedQuotation(null);
    } catch (error) {
      showError('Failed to approve quotation');
    }
  };

  const handleRejectQuotation = async () => {
    if (!selectedQuotation) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setQuotations(prev => prev.map(q =>
        q.id === selectedQuotation.id
          ? { ...q, status: 'rejected', rejectedAt: new Date().toISOString(), rejectedReason: rejectReason }
          : q
      ));

      showWarning(`Quotation ${selectedQuotation.quotationNumber} rejected`);
      setShowRejectConfirm(false);
      setRejectReason('');
      setSelectedQuotation(null);
    } catch (error) {
      showError('Failed to reject quotation');
    }
  };

  const handleSendQuotation = async () => {
    if (!selectedQuotation) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setQuotations(prev => prev.map(q =>
        q.id === selectedQuotation.id
          ? { ...q, status: 'sent', sentAt: new Date().toISOString() }
          : q
      ));

      showInfo(`Quotation ${selectedQuotation.quotationNumber} sent to client`);
      setShowSendConfirm(false);
      setSelectedQuotation(null);
    } catch (error) {
      showError('Failed to send quotation');
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: 'success' | 'warning' | 'danger' | 'info' | 'gray'; label: string }> = {
      pending: { variant: 'warning', label: 'Pending' },
      approved: { variant: 'success', label: 'Approved' },
      rejected: { variant: 'danger', label: 'Rejected' },
      expired: { variant: 'gray', label: 'Expired' },
      sent: { variant: 'info', label: 'Sent' },
    };
    const config = variants[status] || variants.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, { variant: 'danger' | 'warning' | 'info' | 'gray'; label: string }> = {
      low: { variant: 'gray', label: 'Low' },
      medium: { variant: 'info', label: 'Medium' },
      high: { variant: 'warning', label: 'High' },
      urgent: { variant: 'danger', label: 'Urgent' },
    };
    const config = variants[priority] || variants.medium;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isExpired = (validUntil: string) => {
    return new Date(validUntil) < new Date();
  };

  const columns = [
    {
      key: 'quotationNumber',
      label: 'Quote #',
      sortable: true,
      render: (value: string, row: Quotation) => (
        <div>
          <p className="font-medium text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{formatDate(row.createdAt)}</p>
        </div>
      ),
    },
    {
      key: 'organizationName',
      label: 'Organization',
      sortable: true,
    },
    {
      key: 'title',
      label: 'Title',
      sortable: true,
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (value: number, row: Quotation) => (
        <span className="font-medium">{formatCurrency(value, row.currency)}</span>
      ),
    },
    {
      key: 'priority',
      label: 'Priority',
      render: (value: string) => getPriorityBadge(value),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string, row: Quotation) => (
        <div className="space-y-1">
          {getStatusBadge(value)}
          {isExpired(row.validUntil) && value === 'pending' && (
            <div className="text-xs text-red-600">Expired</div>
          )}
        </div>
      ),
    },
    {
      key: 'validUntil',
      label: 'Valid Until',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm">
          {formatDate(value)}
          {isExpired(value) && (
            <div className="text-xs text-red-600">Expired</div>
          )}
        </div>
      ),
    },
  ];

  const actions = [
    {
      label: 'View',
      onClick: (quotation: Quotation) => {
        setSelectedQuotation(quotation);
        setShowDetailsModal(true);
      },
      className: 'text-blue-600 hover:text-blue-800',
      icon: '👁️',
    },
    {
      label: 'Send',
      onClick: (quotation: Quotation) => {
        if (quotation.status === 'pending') {
          setSelectedQuotation(quotation);
          setShowSendConfirm(true);
        }
      },
      className: 'text-green-600 hover:text-green-800',
      icon: '📧',
      show: (quotation: Quotation) => quotation.status === 'pending',
    },
    {
      label: 'Approve',
      onClick: (quotation: Quotation) => {
        if (quotation.status === 'pending' || quotation.status === 'sent') {
          setSelectedQuotation(quotation);
          setShowApproveConfirm(true);
        }
      },
      className: 'text-indigo-600 hover:text-indigo-800',
      icon: '✅',
      show: (quotation: Quotation) => quotation.status === 'pending' || quotation.status === 'sent',
    },
    {
      label: 'Reject',
      onClick: (quotation: Quotation) => {
        if (quotation.status === 'pending' || quotation.status === 'sent') {
          setSelectedQuotation(quotation);
          setShowRejectConfirm(true);
        }
      },
      className: 'text-red-600 hover:text-red-800',
      icon: '❌',
      show: (quotation: Quotation) => quotation.status === 'pending' || quotation.status === 'sent',
    },
  ];

  const filteredQuotations = quotations.filter(q => {
    const matchesSearch = 
      q.quotationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.organizationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || q.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || q.priority === filterPriority;
    
    const matchesDateRange = (!dateRange.start || new Date(q.createdAt) >= new Date(dateRange.start)) &&
                              (!dateRange.end || new Date(q.createdAt) <= new Date(dateRange.end));
    
    return matchesSearch && matchesStatus && matchesPriority && matchesDateRange;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quotations</h1>
          <p className="text-gray-600 mt-1">Manage and track all quotations</p>
        </div>
        <Button
          onClick={() => {
            showInfo('Create quotation feature coming soon', 'Info');
          }}
          icon="➕"
        >
          Create Quotation
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Quotes</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              📄
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
              ⏳
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Approved</p>
              <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              ✅
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Rejected</p>
              <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
            </div>
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600">
              ❌
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Value</p>
              <p className="text-2xl font-bold text-purple-600">{formatCurrency(stats.totalAmount)}</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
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
              { value: 'pending', label: 'Pending' },
              { value: 'sent', label: 'Sent' },
              { value: 'approved', label: 'Approved' },
              { value: 'rejected', label: 'Rejected' },
              { value: 'expired', label: 'Expired' },
            ],
            value: filterStatus,
            onChange: setFilterStatus,
          },
          {
            label: 'Priority',
            options: [
              { value: 'all', label: 'All Priorities' },
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
              { value: 'urgent', label: 'Urgent' },
            ],
            value: filterPriority,
            onChange: setFilterPriority,
          },
        ]}
      />

      {/* Date Range Filter */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              From Date
            </label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              To Date
            </label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setDateRange({ start: '', end: '' })}
          >
            Clear Dates
          </Button>
        </div>
      </div>

      {/* Quotations Table */}
      <DataTable
        columns={columns}
        data={filteredQuotations}
        actions={actions}
        loading={loading}
        onRowClick={(quotation) => {
          setSelectedQuotation(quotation);
          setShowDetailsModal(true);
        }}
        itemsPerPage={10}
      />

      {/* Quotation Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedQuotation(null);
        }}
        title="Quotation Details"
        size="xl"
      >
        {selectedQuotation && (
          <div className="space-y-6">
            {/* Modal content - same as before */}
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedQuotation.quotationNumber}
                </h3>
                <p className="text-sm text-gray-500">
                  Created: {formatDate(selectedQuotation.createdAt)}
                </p>
              </div>
              <div className="text-right">
                <div className="mb-1">{getStatusBadge(selectedQuotation.status)}</div>
                <div>{getPriorityBadge(selectedQuotation.priority)}</div>
              </div>
            </div>

            {/* Add more modal content here... */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        isOpen={showApproveConfirm}
        onClose={() => {
          setShowApproveConfirm(false);
          setSelectedQuotation(null);
        }}
        onConfirm={handleApproveQuotation}
        title="Approve Quotation"
        message={`Are you sure you want to approve "${selectedQuotation?.quotationNumber}"?`}
        type="success"
        confirmText="Approve"
      />

      <ConfirmDialog
        isOpen={showRejectConfirm}
        onClose={() => {
          setShowRejectConfirm(false);
          setRejectReason('');
          setSelectedQuotation(null);
        }}
        onConfirm={handleRejectQuotation}
        title="Reject Quotation"
        message="Are you sure you want to reject this quotation?"
        type="danger"
        confirmText="Reject"
      />

      <ConfirmDialog
        isOpen={showSendConfirm}
        onClose={() => {
          setShowSendConfirm(false);
          setSelectedQuotation(null);
        }}
        onConfirm={handleSendQuotation}
        title="Send Quotation"
        message={`Are you sure you want to send "${selectedQuotation?.quotationNumber}" to the client?`}
        type="info"
        confirmText="Send"
      />
    </div>
  );
}
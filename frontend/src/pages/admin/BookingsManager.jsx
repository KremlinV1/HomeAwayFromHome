import React, { useState, useEffect } from 'react';
import { Calendar, Filter, Search, Check, X, AlertTriangle, Clock, BarChart2, Download, Printer, RefreshCw } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import BookingDetails from './components/BookingDetails';

const API_BASE_URL = 'http://localhost:5000/api';

const BookingsManager = () => {
  const { theme } = useTheme();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDateRange, setSelectedDateRange] = useState('upcoming');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [bookingsMetrics, setBookingsMetrics] = useState({
    total: 0,
    completed: 0,
    upcoming: 0,
    cancelled: 0,
    revenue: 0
  });

  // Mock data for demonstration - would come from API in production
  const mockBookings = [
    {
      id: 'B-12345',
      propertyId: 'P-789',
      propertyTitle: 'Mountain View Cabin',
      propertyImage: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      guestName: 'John Smith',
      guestEmail: 'john.smith@example.com',
      guestPhone: '555-123-4567',
      checkIn: '2025-07-25',
      checkOut: '2025-07-30',
      nights: 5,
      guests: 2,
      status: 'confirmed',
      totalAmount: 750.00,
      paymentStatus: 'paid',
      createdAt: '2025-07-10T15:30:00Z',
      specialRequests: 'Late check-in, around 10 PM',
      location: 'Aspen, Colorado'
    },
    {
      id: 'B-12346',
      propertyId: 'P-456',
      propertyTitle: 'Beachfront Apartment',
      propertyImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      guestName: 'Sarah Johnson',
      guestEmail: 'sarah.j@example.com',
      guestPhone: '555-987-6543',
      checkIn: '2025-08-01',
      checkOut: '2025-08-07',
      nights: 6,
      guests: 4,
      status: 'confirmed',
      totalAmount: 1200.00,
      paymentStatus: 'paid',
      createdAt: '2025-07-05T10:15:00Z',
      specialRequests: 'Need extra beach towels',
      location: 'Miami Beach, Florida'
    },
    {
      id: 'B-12347',
      propertyId: 'P-123',
      propertyTitle: 'Downtown Loft',
      propertyImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      guestName: 'Michael Brown',
      guestEmail: 'michael.b@example.com',
      guestPhone: '555-555-1234',
      checkIn: '2025-07-15',
      checkOut: '2025-07-18',
      nights: 3,
      guests: 2,
      status: 'completed',
      totalAmount: 450.00,
      paymentStatus: 'paid',
      createdAt: '2025-07-01T08:45:00Z',
      specialRequests: '',
      location: 'Chicago, Illinois'
    },
    {
      id: 'B-12348',
      propertyId: 'P-234',
      propertyTitle: 'Luxury Villa with Pool',
      propertyImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      guestName: 'Emma Wilson',
      guestEmail: 'emma.w@example.com',
      guestPhone: '555-222-3333',
      checkIn: '2025-07-20',
      checkOut: '2025-07-27',
      nights: 7,
      guests: 6,
      status: 'cancelled',
      totalAmount: 2100.00,
      paymentStatus: 'refunded',
      createdAt: '2025-06-15T14:20:00Z',
      specialRequests: 'Need baby crib and high chair',
      location: 'Palm Springs, California'
    },
    {
      id: 'B-12349',
      propertyId: 'P-567',
      propertyTitle: 'Cozy Mountain Cottage',
      propertyImage: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      guestName: 'David Thompson',
      guestEmail: 'david.t@example.com',
      guestPhone: '555-444-6666',
      checkIn: '2025-08-10',
      checkOut: '2025-08-15',
      nights: 5,
      guests: 3,
      status: 'pending',
      totalAmount: 875.00,
      paymentStatus: 'authorized',
      createdAt: '2025-07-08T11:30:00Z',
      specialRequests: 'Allergic to feathers, need hypoallergenic bedding',
      location: 'Boulder, Colorado'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchBookings = async () => {
      try {
        // In a real application, this would be an API call
        // const response = await fetch(`${API_BASE_URL}/bookings`);
        // const data = await response.json();
        
        // Using mock data for now
        setTimeout(() => {
          setBookings(mockBookings);
          calculateMetrics(mockBookings);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Error fetching bookings:', error);
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const calculateMetrics = (bookingsData) => {
    const metrics = {
      total: bookingsData.length,
      completed: bookingsData.filter(b => b.status === 'completed').length,
      upcoming: bookingsData.filter(b => b.status === 'confirmed').length,
      cancelled: bookingsData.filter(b => b.status === 'cancelled').length,
      revenue: bookingsData.reduce((total, booking) => {
        if (booking.status !== 'cancelled') {
          return total + booking.totalAmount;
        }
        return total;
      }, 0)
    };

    setBookingsMetrics(metrics);
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
  };

  const handleDateRangeChange = (range) => {
    setSelectedDateRange(range);
  };

  const handleBookingClick = (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedBooking(null);
  };

  const updateBookingStatus = (id, newStatus) => {
    const updatedBookings = bookings.map(booking => {
      if (booking.id === id) {
        return { ...booking, status: newStatus };
      }
      return booking;
    });
    
    setBookings(updatedBookings);
    calculateMetrics(updatedBookings);
    
    if (selectedBooking && selectedBooking.id === id) {
      setSelectedBooking({ ...selectedBooking, status: newStatus });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <Check size={12} className="mr-1" />
            Confirmed
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <Check size={12} className="mr-1" />
            Completed
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <X size={12} className="mr-1" />
            Cancelled
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock size={12} className="mr-1" />
            Pending
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {status}
          </span>
        );
    }
  };

  // Filter bookings based on search term and selected filters
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || booking.status === selectedStatus;
    
    // Date range filtering logic would go here
    // This is simplified for demonstration
    
    return matchesSearch && matchesStatus;
  });

  // Format date to readable string
  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" 
               style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p className="text-gray-600">Loading bookings data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h1 className="text-3xl font-bold text-gray-900">Bookings Manager</h1>
              <p className="text-gray-600 mt-1">Manage and track all property bookings</p>
            </div>
            <div className="flex space-x-3">
              <button 
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium bg-white hover:bg-gray-50"
              >
                <Printer size={18} className="mr-2" />
                Print
              </button>
              <button 
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium bg-white hover:bg-gray-50"
              >
                <Download size={18} className="mr-2" />
                Export
              </button>
              <button 
                className="inline-flex items-center px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white"
                style={{ backgroundColor: 'var(--theme-primary)' }}
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => {
                    setLoading(false);
                  }, 500);
                }}
              >
                <RefreshCw size={18} className="mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                  <BarChart2 className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Bookings</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{bookingsMetrics.total}</dd>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                  <Check className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dt className="text-sm font-medium text-gray-500 truncate">Upcoming</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{bookingsMetrics.upcoming}</dd>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                  <Check className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dt className="text-sm font-medium text-gray-500 truncate">Completed</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{bookingsMetrics.completed}</dd>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-red-100 rounded-md p-3">
                  <X className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dt className="text-sm font-medium text-gray-500 truncate">Cancelled</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{bookingsMetrics.cancelled}</dd>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                  <div className="h-6 w-6 text-green-600 flex items-center justify-center font-bold">$</div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Revenue</dt>
                  <dd className="text-2xl font-semibold text-gray-900">${bookingsMetrics.revenue.toLocaleString()}</dd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by ID, guest name, property..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                  style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                />
              </div>
            </div>
            
            <div className="md:w-48">
              <div className="relative">
                <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedStatus}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                  style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            
            <div className="md:w-48">
              <div className="relative">
                <Calendar size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedDateRange}
                  onChange={(e) => handleDateRangeChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                  style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="past">Past</option>
                  <option value="thisMonth">This Month</option>
                  <option value="lastMonth">Last Month</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Property
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Guest
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dates
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBookings.map((booking) => (
                  <tr 
                    key={booking.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleBookingClick(booking)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img className="h-10 w-10 rounded-md object-cover" src={booking.propertyImage} alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{booking.propertyTitle}</div>
                          <div className="text-sm text-gray-500">{booking.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{booking.guestName}</div>
                      <div className="text-xs text-gray-500">{booking.guestEmail}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                      </div>
                      <div className="text-xs text-gray-500">{booking.nights} nights • {booking.guests} guests</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">${booking.totalAmount.toFixed(2)}</div>
                      <div className="text-xs text-gray-500">
                        {booking.paymentStatus === 'paid' ? 'Paid' : 
                         booking.paymentStatus === 'refunded' ? 'Refunded' : 
                         'Pending'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(booking.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookingClick(booking);
                        }}
                        className="text-theme-primary hover:text-theme-primary-dark"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredBookings.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search size={48} className="mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Booking Details Modal */}
      {showDetailsModal && selectedBooking && (
        <BookingDetails
          booking={selectedBooking}
          onClose={closeDetailsModal}
          onUpdateStatus={updateBookingStatus}
        />
      )}
    </div>
  );
};

export default BookingsManager;

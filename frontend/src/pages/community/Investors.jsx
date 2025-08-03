import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, BarChart, DollarSign, FileText, Clock, ExternalLink } from 'lucide-react';

const Investors = () => {
  // Financial highlights
  const financialHighlights = [
    { 
      metric: "Annual Revenue", 
      value: "$8.4B", 
      growth: "+24% YoY",
      period: "FY 2024"
    },
    { 
      metric: "Adjusted EBITDA", 
      value: "$2.9B", 
      growth: "+32% YoY",
      period: "FY 2024"
    },
    { 
      metric: "Free Cash Flow", 
      value: "$3.3B", 
      growth: "+27% YoY",
      period: "FY 2024"
    },
    { 
      metric: "Active Listings", 
      value: "10M+", 
      growth: "+15% YoY",
      period: "Q2 2025"
    }
  ];

  // Recent reports
  const recentReports = [
    {
      title: "Q2 2025 Earnings Report",
      date: "July 15, 2025",
      type: "Quarterly Report",
      link: "#q2-2025"
    },
    {
      title: "Annual Shareholder Meeting",
      date: "June 22, 2025",
      type: "Presentation",
      link: "#annual-meeting-2025"
    },
    {
      title: "Sustainability Report 2024",
      date: "May 10, 2025",
      type: "ESG Report",
      link: "#sustainability-2024"
    },
    {
      title: "Q1 2025 Earnings Report",
      date: "April 20, 2025",
      type: "Quarterly Report",
      link: "#q1-2025"
    }
  ];

  // Leadership team
  const leadershipTeam = [
    {
      name: "Alexandra Chen",
      position: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Marcus Johnson",
      position: "Chief Financial Officer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Priya Sharma",
      position: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "David Ortiz",
      position: "Chief Operating Officer",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-theme-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Link to="/" className="flex items-center text-white hover:text-gray-200">
              <ArrowLeft size={18} className="mr-2" />
              Back to Home
            </Link>
          </div>
          <div className="flex items-center mb-4">
            <TrendingUp size={32} className="mr-3" />
            <h1 className="text-4xl font-bold">Investor Relations</h1>
          </div>
          <p className="text-xl max-w-3xl">Financial information, reports, and resources for StayHub investors.</p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stock ticker (mock) */}
        <div className="mb-16 bg-gray-50 rounded-xl p-6">
          <div className="flex flex-wrap justify-between items-center">
            <div>
              <h2 className="text-2xl font-semibold mb-1">STAY</h2>
              <p className="text-gray-500">NASDAQ</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-medium mb-1 flex items-center">
                $243.78 <span className="text-green-600 ml-2 flex items-center text-lg">+2.54% <TrendingUp size={16} className="ml-1" /></span>
              </div>
              <p className="text-gray-500 text-sm">Last updated: July 18, 2025, 4:00 PM ET</p>
            </div>
          </div>
        </div>
        
        {/* Financial highlights */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Financial Highlights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {financialHighlights.map((item, index) => (
              <div key={index} className="border rounded-lg p-6">
                <h3 className="text-gray-600 text-sm mb-1">{item.metric}</h3>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold mr-2">{item.value}</span>
                  <span className="text-green-600 font-medium">{item.growth}</span>
                </div>
                <p className="text-gray-500 text-sm mt-2">{item.period}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Company overview */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Company Overview</h2>
          <div className="bg-gray-50 rounded-xl p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-medium mb-4">About StayHub</h3>
                <p className="text-gray-600 mb-4">
                  StayHub is a global platform that connects hosts and guests for unique stay and experience opportunities worldwide.
                  Founded in 2018, we've grown to over 10 million listings across 220+ countries and territories.
                </p>
                <p className="text-gray-600">
                  Our mission is to create a world where anyone can belong anywhere, providing healthy travel that is local, authentic, 
                  diverse, inclusive and sustainable.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-4">Growth Strategy</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <DollarSign size={20} className="mr-2 text-theme-primary flex-shrink-0 mt-0.5" />
                    <span>Expansion into emerging markets with focus on Asia-Pacific and Latin America</span>
                  </li>
                  <li className="flex items-start">
                    <DollarSign size={20} className="mr-2 text-theme-primary flex-shrink-0 mt-0.5" />
                    <span>Development of premium and luxury stay categories</span>
                  </li>
                  <li className="flex items-start">
                    <DollarSign size={20} className="mr-2 text-theme-primary flex-shrink-0 mt-0.5" />
                    <span>Enhancement of experiences platform with local partnerships</span>
                  </li>
                  <li className="flex items-start">
                    <DollarSign size={20} className="mr-2 text-theme-primary flex-shrink-0 mt-0.5" />
                    <span>Investment in sustainable travel initiatives and carbon reduction</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recent reports */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Recent Reports</h2>
          <div className="border rounded-lg overflow-hidden">
            {recentReports.map((report, index) => (
              <a 
                key={index} 
                href={report.link}
                className={`block p-6 hover:bg-gray-50 transition-colors ${
                  index !== recentReports.length - 1 ? 'border-b' : ''
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-start">
                    <div className="bg-theme-primary/10 p-2 rounded-md mr-4">
                      <FileText size={20} className="text-theme-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium">{report.title}</h3>
                      <p className="text-gray-500 text-sm">{report.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock size={16} className="mr-1" />
                    {report.date}
                    <ExternalLink size={16} className="ml-3 text-theme-primary" />
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-4 text-right">
            <a href="#all-reports" className="text-theme-primary font-medium hover:underline inline-flex items-center">
              View all reports <ArrowLeft size={16} className="ml-1 transform rotate-180" />
            </a>
          </div>
        </div>
        
        {/* Leadership */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Leadership Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipTeam.map((person, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={person.image} 
                    alt={person.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-lg">{person.name}</h3>
                  <p className="text-gray-600">{person.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Investor resources */}
        <div className="bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-6">Investor Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="#financial-reports" className="flex items-center p-4 bg-white rounded-lg border hover:shadow-md transition-shadow">
              <BarChart size={24} className="text-theme-primary mr-3" />
              <div>
                <h3 className="font-medium">Financial Reports</h3>
                <p className="text-gray-600 text-sm">Quarterly and annual reports</p>
              </div>
            </a>
            <a href="#presentations" className="flex items-center p-4 bg-white rounded-lg border hover:shadow-md transition-shadow">
              <FileText size={24} className="text-theme-primary mr-3" />
              <div>
                <h3 className="font-medium">Presentations</h3>
                <p className="text-gray-600 text-sm">Investor and conference presentations</p>
              </div>
            </a>
            <a href="#events-calendar" className="flex items-center p-4 bg-white rounded-lg border hover:shadow-md transition-shadow">
              <Clock size={24} className="text-theme-primary mr-3" />
              <div>
                <h3 className="font-medium">Events Calendar</h3>
                <p className="text-gray-600 text-sm">Upcoming investor events</p>
              </div>
            </a>
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">Join our investor email list for updates</p>
            <a 
              href="#investor-email" 
              className="inline-block bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors"
            >
              Subscribe to Updates
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Investors;

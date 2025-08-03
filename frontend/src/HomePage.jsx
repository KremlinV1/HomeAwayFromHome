import React from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import PropertyCard from './components/properties/PropertyCard';
import { useProperty } from './contexts/PropertyContext';

function PropertySection({ title, properties }) {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
        <div className="flex space-x-2">
          <button className="p-2 border border-gray-300 rounded-full hover:border-gray-400 transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button className="p-2 border border-gray-300 rounded-full hover:border-gray-400 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      
      {properties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center border border-gray-200 rounded-xl bg-gray-50">
          <Home size={48} className="text-gray-400 mb-4" />
          <h3 className="text-xl font-medium text-gray-700 mb-2">Properties coming soon</h3>
          <p className="text-gray-500">Check back later or be the first to add a property!</p>
        </div>
      )}
    </div>
  );
}

function HeroSection() {
  return (
    <div className="relative">
      {/* Hero Background */}
      <div 
        className="h-96 bg-cover bg-center rounded-2xl mb-12 flex items-center justify-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop)'
        }}
      >
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Find your next stay</h1>
          <p className="text-xl mb-8">Discover unique places to stay around the world</p>
          <button 
            className="px-8 py-3 rounded-full font-medium text-white transition-colors"
            style={{ 
              backgroundColor: 'var(--theme-primary)',
              ':hover': { backgroundColor: 'var(--theme-primary-hover)' }
            }}
          >
            Start exploring
          </button>
        </div>
      </div>
    </div>
  );
}

const HomePage = () => {
  const { properties, isLoading } = useProperty();
  
  // Create property sections based on actual data
  const populatePropertySections = () => {
    if (isLoading) {
      return [
        { title: 'Loading properties...', properties: [] }
      ];
    }

    // Log properties for debugging
    console.log('Available properties for display:', properties);
    
    // Create sections based on real property data
    const sections = [];
    
    // New York properties
    const newYorkProperties = properties.filter(p => 
      p.location && p.location.toLowerCase().includes('new york'));
    if (newYorkProperties.length > 0 || properties.length === 0) {
      sections.push({
        title: 'Popular homes in New York',
        properties: newYorkProperties
      });
    }
    
    // California properties
    const californiaProperties = properties.filter(p => 
      p.location && (p.location.toLowerCase().includes('california') || 
                    p.location.toLowerCase().includes('ca') || 
                    p.location.toLowerCase().includes('los angeles') || 
                    p.location.toLowerCase().includes('san francisco')));
    if (californiaProperties.length > 0 || properties.length === 0) {
      sections.push({
        title: 'Trending in California',
        properties: californiaProperties
      });
    }
    
    // If no location-based sections have properties, show all properties
    if ((sections.every(section => section.properties.length === 0) || sections.length === 0) && properties.length > 0) {
      console.log('Adding all properties section with', properties.length, 'properties');
      sections.push({
        title: 'Available Properties',
        properties: properties
      });
    }

    // If no sections have properties, ensure we always have at least one section with empty properties
    // This will trigger the "Properties coming soon" message
    if (sections.length === 0) {
      sections.push({
        title: 'Available Properties',
        properties: []
      });
    }
    
    return sections;
  };
  
  const propertySections = populatePropertySections();
  
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <HeroSection />
      
      {propertySections.map((section, index) => (
        <PropertySection
          key={index}
          title={section.title}
          properties={section.properties}
        />
      ))}
      
      {/* Inspiration Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Inspiration for future getaways</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'New York', distance: '2 hours away' },
            { name: 'Los Angeles', distance: '5 hours away' },
            { name: 'Miami', distance: '3 hours away' },
            { name: 'San Francisco', distance: '6 hours away' },
          ].map((destination, index) => (
            <div key={index} className="p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
              <h3 className="font-medium text-gray-900">{destination.name}</h3>
              <p className="text-gray-600 text-sm">{destination.distance}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default HomePage;


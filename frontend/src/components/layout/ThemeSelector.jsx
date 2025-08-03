import React from 'react';
import { Palette } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeSelector = () => {
  const { themes, currentTheme, changeTheme } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white rounded-full shadow-lg border border-gray-200 p-2">
        <div className="flex items-center space-x-2">
          <Palette size={20} className="text-gray-600 ml-2" />
          <div className="flex space-x-1">
            {Object.entries(themes).map(([key, theme]) => (
              <button
                key={key}
                onClick={() => changeTheme(key)}
                className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                  currentTheme === key 
                    ? 'border-gray-800 shadow-md' 
                    : 'border-gray-300 hover:border-gray-500'
                }`}
                style={{ backgroundColor: theme.primary }}
                title={theme.name}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;


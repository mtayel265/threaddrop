import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Sparkles, Palette, TrendingUp } from 'lucide-react';

const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Welcome Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Welcome back, <span className="text-purple-600">{user?.email?.split('@')[0]}!</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Ready to create something amazing? Let your imagination run wild and design your next favorite T-shirt.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/design"
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center"
              >
                <Sparkles className="mr-2 h-6 w-6" />
                Start Designing
              </Link>
              <Link
                to="/showcase"
                className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-purple-600 hover:text-white transition-all duration-200 flex items-center justify-center"
              >
                <TrendingUp className="mr-2 h-6 w-6" />
                Designs of the Week
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What would you like to create today?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Link
              to="/design?mode=ai"
              className="group p-8 rounded-2xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-200 transition-colors duration-200">
                  <Sparkles className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold ml-4">AI-Generated Design</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Share your mood, quote, or idea and let our AI create a unique design just for you.
              </p>
              <div className="text-purple-600 font-medium group-hover:text-purple-700">
                Try AI Design →
              </div>
            </Link>

            <Link
              to="/design?mode=upload"
              className="group p-8 rounded-2xl border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-200">
                  <Palette className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold ml-4">Upload Your Design</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Already have a design? Upload your image and customize it on our premium T-shirts.
              </p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Upload Design →
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join thousands of creators who have already designed their perfect T-shirt
            </p>
            <Link
              to="/design"
              className="inline-flex items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Create Your First Design
              <Sparkles className="ml-2 h-6 w-6" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Heart, ShoppingCart } from 'lucide-react';

interface FeaturedDesign {
  id: string;
  title: string;
  image_url: string;
  prompt: string | null;
  is_featured: boolean;
}

const Showcase: React.FC = () => {
  const [designs, setDesigns] = useState<FeaturedDesign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedDesigns();
  }, []);

  const fetchFeaturedDesigns = async () => {
    try {
      const { data, error } = await supabase
        .from('designs')
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // If no featured designs, use placeholder data
      if (!data || data.length === 0) {
        setDesigns(getPlaceholderDesigns());
      } else {
        setDesigns(data);
      }
    } catch (error) {
      console.error('Error fetching designs:', error);
      setDesigns(getPlaceholderDesigns());
    } finally {
      setLoading(false);
    }
  };

  const getPlaceholderDesigns = (): FeaturedDesign[] => [
    {
      id: '1',
      title: 'Sunset Vibes',
      image_url: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Peaceful sunset with motivational quote',
      is_featured: true,
    },
    {
      id: '2',
      title: 'Cosmic Dreams',
      image_url: 'https://images.pexels.com/photos/8349277/pexels-photo-8349277.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Space-themed design with stars and galaxy',
      is_featured: true,
    },
    {
      id: '3',
      title: 'Urban Style',
      image_url: 'https://images.pexels.com/photos/7679721/pexels-photo-7679721.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Modern street art inspiration',
      is_featured: true,
    },
    {
      id: '4',
      title: 'Nature Flow',
      image_url: 'https://images.pexels.com/photos/6976912/pexels-photo-6976912.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Botanical elements with flowing design',
      is_featured: true,
    },
    {
      id: '5',
      title: 'Retro Wave',
      image_url: 'https://images.pexels.com/photos/6976913/pexels-photo-6976913.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: '80s retro aesthetic with neon colors',
      is_featured: true,
    },
    {
      id: '6',
      title: 'Minimalist Zen',
      image_url: 'https://images.pexels.com/photos/6976914/pexels-photo-6976914.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Clean, simple design with zen philosophy',
      is_featured: true,
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Designs of the Week
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover trending T-shirt designs created by our community and AI. 
            Get inspired or order your favorite design today.
          </p>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 mb-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Want to Create Your Own?
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Use our AI-powered design tool to bring your ideas to life
          </p>
          <Link
            to="/design"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Start Designing
          </Link>
        </div>

        {/* Design Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {designs.map((design) => (
            <div
              key={design.id}
              className="bg-white rounded-2xl shadow-sm border hover:shadow-lg transition-all duration-200 overflow-hidden group"
            >
              {/* Design Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={design.image_url}
                  alt={design.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200"></div>
                
                {/* Overlay Actions */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors duration-200">
                    <Heart className="h-5 w-5 text-gray-700" />
                  </button>
                </div>
              </div>

              {/* Design Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {design.title}
                </h3>
                {design.prompt && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    "{design.prompt}"
                  </p>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">$29.99</span>
                  <Link
                    to={`/design?prompt=${encodeURIComponent(design.prompt || design.title)}`}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200 flex items-center"
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Customize
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors duration-200">
            Load More Designs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Showcase;
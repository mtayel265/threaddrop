import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Sparkles, Upload, Shirt, Plus } from 'lucide-react';

const Design: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') || 'ai';
  
  const [mode, setMode] = useState<'ai' | 'upload'>(initialMode as 'ai' | 'upload');
  const [prompt, setPrompt] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [generatedDesign, setGeneratedDesign] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  // T-shirt customization
  const [size, setSize] = useState('M');
  const [color, setColor] = useState('white');
  const [printLocation, setPrintLocation] = useState<'front' | 'back'>('front');
  
  const { addItem } = useCart();

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { name: 'white', value: '#FFFFFF', border: '#E5E7EB' },
    { name: 'black', value: '#000000' },
    { name: 'navy', value: '#1E3A8A' },
    { name: 'red', value: '#DC2626' },
    { name: 'purple', value: '#7C3AED' },
  ];

  const generateAIDesign = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    try {
      // Simulated AI generation - replace with actual Gemini API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, using a placeholder image
      const placeholderDesigns = [
        'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/8349277/pexels-photo-8349277.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/7679721/pexels-photo-7679721.jpeg?auto=compress&cs=tinysrgb&w=400',
      ];
      
      const randomDesign = placeholderDesigns[Math.floor(Math.random() * placeholderDesigns.length)];
      setGeneratedDesign(randomDesign);
    } catch (error) {
      alert('Failed to generate design. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setGeneratedDesign(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addToCart = () => {
    if (!generatedDesign) return;

    const item = {
      id: Date.now().toString(),
      type: mode,
      designUrl: generatedDesign,
      prompt: mode === 'ai' ? prompt : uploadedFile?.name,
      size,
      color,
      printLocation,
      price: 29.99,
    };

    addItem(item);
    alert('Added to cart successfully!');
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Design Your T-Shirt</h1>
          <p className="text-lg text-gray-600">Create something unique that represents you</p>
        </div>

        {/* Mode Selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-1 shadow-sm border">
            <button
              onClick={() => setMode('ai')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                mode === 'ai'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              <Sparkles className="inline-block w-5 h-5 mr-2" />
              AI Generate
            </button>
            <button
              onClick={() => setMode('upload')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                mode === 'upload'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              <Upload className="inline-block w-5 h-5 mr-2" />
              Upload Design
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Design Input Section */}
          <div className="space-y-6">
            {mode === 'ai' ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border">
                <h2 className="text-2xl font-semibold mb-4">Tell AI Your Idea</h2>
                <p className="text-gray-600 mb-6">
                  Describe your mood, share a quote, or explain your creative vision
                </p>
                
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter your mood, quote, or idea... (e.g., 'Sunset vibes with motivational quote', 'Minimalist cat design', 'Retro 80s aesthetic')"
                  className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
                
                <button
                  onClick={generateAIDesign}
                  disabled={loading || !prompt.trim()}
                  className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Generating Design...
                    </div>
                  ) : (
                    <>
                      <Sparkles className="inline-block w-5 h-5 mr-2" />
                      Generate with AI
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-8 shadow-sm border">
                <h2 className="text-2xl font-semibold mb-4">Upload Your Design</h2>
                <p className="text-gray-600 mb-6">
                  Upload a PNG or JPEG image to print on your T-shirt
                </p>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-colors duration-200">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-lg font-semibold text-gray-600 mb-2">
                      Click to upload your design
                    </p>
                    <p className="text-sm text-gray-500">
                      PNG, JPEG up to 10MB
                    </p>
                  </label>
                </div>
                
                {uploadedFile && (
                  <p className="mt-4 text-sm text-green-600">
                    ✓ Uploaded: {uploadedFile.name}
                  </p>
                )}
              </div>
            )}

            {/* Customization Options */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border">
              <h3 className="text-xl font-semibold mb-6">Customize Your T-Shirt</h3>
              
              {/* Size Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Size</label>
                <div className="flex space-x-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 rounded-lg border font-semibold transition-all duration-200 ${
                        size === s
                          ? 'bg-purple-600 text-white border-purple-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">T-Shirt Color</label>
                <div className="flex space-x-3">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                        color === c.name
                          ? 'ring-2 ring-purple-500 ring-offset-2'
                          : 'hover:scale-110'
                      }`}
                      style={{ 
                        backgroundColor: c.value,
                        borderColor: c.border || c.value
                      }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Print Location */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Print Location</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setPrintLocation('front')}
                    className={`px-6 py-3 rounded-lg border font-semibold transition-all duration-200 ${
                      printLocation === 'front'
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
                    }`}
                  >
                    Front
                  </button>
                  <button
                    onClick={() => setPrintLocation('back')}
                    className={`px-6 py-3 rounded-lg border font-semibold transition-all duration-200 ${
                      printLocation === 'back'
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
                    }`}
                  >
                    Back
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border">
            <h3 className="text-xl font-semibold mb-6">Preview</h3>
            
            <div className="relative bg-gray-50 rounded-2xl p-8 mb-6">
              <div className="flex justify-center">
                <div className="relative">
                  {/* T-shirt mockup */}
                  <Shirt 
                    className="h-64 w-64 text-gray-300" 
                    style={{ color: colors.find(c => c.name === color)?.value }}
                  />
                  
                  {/* Design overlay */}
                  {generatedDesign && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img
                        src={generatedDesign}
                        alt="Design preview"
                        className="h-32 w-32 object-cover rounded-lg"
                      />
                    </div>
                  )}
                </div>
              </div>
              
              {!generatedDesign && (
                <p className="text-center text-gray-500 mt-4">
                  {mode === 'ai' ? 'Generate a design to see preview' : 'Upload a design to see preview'}
                </p>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Size:</span>
                <span className="font-semibold">{size}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Color:</span>
                <span className="font-semibold capitalize">{color}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Print Location:</span>
                <span className="font-semibold capitalize">{printLocation}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold">
                <span>Price:</span>
                <span>$29.99</span>
              </div>
            </div>

            <button
              onClick={addToCart}
              disabled={!generatedDesign}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
            >
              <Plus className="mr-2 h-5 w-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Design;
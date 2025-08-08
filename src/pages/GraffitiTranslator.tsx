import { useState } from 'react';
import { Upload, ArrowRight, Info, Wand2 } from 'lucide-react';

const GraffitiTranslator = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [translatedText, setTranslatedText] = useState<string>('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTranslate = () => {
    if (!uploadedImage) return;
    
    setIsTranslating(true);
    // Simulate translation process
    setTimeout(() => {
      // This would typically be an API call to an ML model
      setTranslatedText("RESPECT THE CULTURE - FLOW IN THE STREETS - UNITE THROUGH ART");
      setIsTranslating(false);
    }, 2000);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container-custom py-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Graffiti Translator</h1>
            <p className="text-gray-700">
              Decode and understand graffiti art with our AI-powered translator.
            </p>
          </div>
          <button 
            onClick={() => setShowInfo(!showInfo)} 
            className="btn btn-outline flex items-center"
          >
            <Info size={18} className="mr-2" />
            <span>How it Works</span>
          </button>
        </div>

        {/* Info Section */}
        {showInfo && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 animate-fadeIn">
            <h2 className="text-xl font-bold mb-4">How the Graffiti Translator Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-black p-3 mb-3">
                  <Upload size={24} className="text-white" />
                </div>
                <h3 className="font-semibold mb-2">Upload Your Image</h3>
                <p className="text-gray-600 text-sm">
                  Upload any graffiti or street art image you want to translate.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-black p-3 mb-3">
                  <Wand2 size={24} className="text-white" />
                </div>
                <h3 className="font-semibold mb-2">AI Analysis</h3>
                <p className="text-gray-600 text-sm">
                  Our AI analyzes the style, characters, and composition of the graffiti.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full bg-black p-3 mb-3">
                  <ArrowRight size={24} className="text-white" />
                </div>
                <h3 className="font-semibold mb-2">Get Translation</h3>
                <p className="text-gray-600 text-sm">
                  Receive a translation of the text and symbols in the graffiti.
                </p>
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-600 border-t border-gray-200 pt-4">
              <p>
                <strong>Note:</strong> Our translator works best with clear images of graffiti text. Abstract pieces and highly stylized writing may be more difficult to translate accurately.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
            <h2 className="text-xl font-bold mb-4">Upload Graffiti Image</h2>
            
            <div className="flex-grow flex flex-col items-center justify-center">
              {uploadedImage ? (
                <div className="relative w-full">
                  <img 
                    src={uploadedImage} 
                    alt="Uploaded graffiti" 
                    className="max-h-[300px] mx-auto object-contain rounded-md"
                  />
                  <button 
                    onClick={() => setUploadedImage(null)} 
                    className="absolute top-2 right-2 bg-black bg-opacity-70 text-white rounded-full p-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center w-full">
                  <Upload size={40} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 mb-2">
                    Drag and drop your graffiti image here
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    or
                  </p>
                  <label className="btn btn-outline cursor-pointer">
                    <span>Browse Files</span>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-4">
                    Supports: JPG, PNG, GIF (Max 5MB)
                  </p>
                </div>
              )}
            </div>
            
            <div className="mt-4">
              <button 
                onClick={handleTranslate}
                disabled={!uploadedImage || isTranslating}
                className={`btn btn-primary w-full flex items-center justify-center ${(!uploadedImage || isTranslating) ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isTranslating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white mr-2"></div>
                    <span>Translating...</span>
                  </>
                ) : (
                  <>
                    <Wand2 size={18} className="mr-2" />
                    <span>Translate Graffiti</span>
                  </>
                )}
              </button>
            </div>
          </div>
          
          {/* Results Section */}
          <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
            <h2 className="text-xl font-bold mb-4">Translation Results</h2>
            
            {translatedText ? (
              <div className="flex-grow flex flex-col">
                <div className="bg-black p-6 rounded-md text-white mb-4">
                  <h3 className="text-lg font-semibold mb-3">Translated Text:</h3>
                  <p className="text-2xl font-bold leading-relaxed">{translatedText}</p>
                </div>
                
                <div className="bg-gray-100 p-4 rounded-md">
                  <h3 className="text-md font-semibold mb-2">Style Analysis:</h3>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center">
                      <span className="w-24 font-medium">Style:</span>
                      <span>Wildstyle with geometric elements</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-24 font-medium">Era:</span>
                      <span>Contemporary (2020s influence)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-24 font-medium">Technique:</span>
                      <span>Spray paint, possible stencil elements</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-24 font-medium">Confidence:</span>
                      <span>87% accuracy</span>
                    </li>
                  </ul>
                </div>
                
                <button className="btn btn-outline mt-auto">
                  Save Translation
                </button>
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center">
                <div className="bg-gray-100 p-8 rounded-md">
                  <ArrowRight size={40} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Translation Yet</h3>
                  <p className="text-gray-600">
                    Upload a graffiti image and click "Translate Graffiti" to see the results here.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Recent Translations Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Recent Community Translations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(index => (
              <div key={index} className="card hover:translate-y-[-5px]">
                <div className="aspect-w-16 aspect-h-9">
                  <img 
                    src={`https://images.pexels.com/photos/2119706/pexels-photo-2119706.jpeg?auto=compress&w=600`} 
                    alt={`Community translation ${index}`} 
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">Subway Expression #{index}</h3>
                  <p className="text-sm text-gray-600 mb-2">Translated by User{index}234</p>
                  <div className="bg-gray-100 p-2 rounded text-sm mb-3">
                    <p>"Urban voices speak through color and form."</p>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">3 days ago</span>
                    <button className="text-black hover:underline">View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraffitiTranslator;
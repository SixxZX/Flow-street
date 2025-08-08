import { useState, useEffect } from 'react';
import { Search, Filter, Image, Upload, Heart } from 'lucide-react';

interface ArtPiece {
  id: number;
  title: string;
  artist: string;
  imageUrl: string;
  description: string;
  likes: number;
  category: string;
  isLiked?: boolean;
}

const Gallery = () => {
  const [artworks, setArtworks] = useState<ArtPiece[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  
  // Mock data loading effect
  useEffect(() => {
    setTimeout(() => {
      setArtworks([
        {
          id: 1,
          title: "Urban Expressions",
          artist: "StreetArtist92",
          imageUrl: "https://www.jornaldorap.com.br/wp-content/uploads/2021/04/batalha-da-aldeia.jpg",
          description: "A vibrant piece capturing the essence of urban life and rhythm.",
          likes: 145,
          category: "mural"
        },
        {
          id: 2,
          title: "Concrete Poetry",
          artist: "GrafMaster",
          imageUrl: "C:\Users\pyettro.adsilva\Downloads\Mídia.jpg",
          description: "Words intertwined with abstract shapes, speaking volumes in silence.",
          likes: 89,
          category: "graffiti"
        },
        {
          id: 3,
          title: "Subway Dreams",
          artist: "UrbanVision",
          imageUrl: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg",
          description: "Inspired by late night subway rides and the characters you meet along the way.",
          likes: 213,
          category: "illustration"
        },
        {
          id: 4,
          title: "City Rhythm",
          artist: "BeatStreet",
          imageUrl: "https://images.pexels.com/photos/1647121/pexels-photo-1647121.jpeg",
          description: "The pulse of the city translated into visual form.",
          likes: 76,
          category: "mural"
        },
        {
          id: 5,
          title: "Alleyway Tales",
          artist: "ShadowWalker",
          imageUrl: "https://images.pexels.com/photos/2119706/pexels-photo-2119706.jpeg",
          description: "Stories told through spray cans in forgotten corners of the city.",
          likes: 167,
          category: "graffiti"
        },
        {
          id: 6,
          title: "Concrete Canvas",
          artist: "UrbanDecay",
          imageUrl: "https://images.pexels.com/photos/1690351/pexels-photo-1690351.jpeg",
          description: "Finding beauty in urban decay and transformation.",
          likes: 105,
          category: "illustration"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const toggleLike = (id: number) => {
    setArtworks(artworks.map(artwork => {
      if (artwork.id === id) {
        const isLiked = artwork.isLiked || false;
        return {
          ...artwork,
          likes: isLiked ? artwork.likes - 1 : artwork.likes + 1,
          isLiked: !isLiked
        };
      }
      return artwork;
    }));
  };

  const filteredArtworks = artworks.filter(artwork => {
    const matchesFilter = filter === 'all' || artwork.category === filter;
    const matchesSearch = artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          artwork.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          artwork.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = [
    { value: 'all', label: 'All Art' },
    { value: 'graffiti', label: 'Graffiti' },
    { value: 'mural', label: 'Murals' },
    { value: 'illustration', label: 'Illustrations' }
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container-custom py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Art Gallery</h1>
            <p className="text-gray-700">
              Explore urban art from creators worldwide or share your own work.
            </p>
          </div>
          <button 
            onClick={() => setIsUploadOpen(true)} 
            className="btn btn-primary mt-4 md:mt-0 flex items-center"
          >
            <Upload size={18} className="mr-2" />
            <span>Submit Your Art</span>
          </button>
        </div>
        
        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search artworks or artists..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <Filter size={18} className="text-gray-500 mr-2" />
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="input max-w-xs"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black mx-auto mb-4"></div>
            <p>Loading gallery...</p>
          </div>
        ) : filteredArtworks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtworks.map(artwork => (
              <div key={artwork.id} className="card group">
                <div className="aspect-w-16 aspect-h-12 relative overflow-hidden">
                  <img 
                    src={artwork.imageUrl} 
                    alt={artwork.title} 
                    className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm">
                    {artwork.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-xl mb-1">{artwork.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">by {artwork.artist}</p>
                  <p className="text-gray-700 mb-4 line-clamp-2">{artwork.description}</p>
                  <div className="flex justify-between items-center">
                    <button 
                      className={`flex items-center gap-1 ${artwork.isLiked ? 'text-red-500' : 'text-gray-500'}`}
                      onClick={() => toggleLike(artwork.id)}
                    >
                      <Heart size={18} fill={artwork.isLiked ? 'currentColor' : 'none'} />
                      <span>{artwork.likes}</span>
                    </button>
                    <button className="text-sm underline">View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <Image size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-medium mb-1">No artworks found</h3>
            <p className="text-gray-600">
              Try adjusting your search or filter to find what you're looking for.
            </p>
          </div>
        )}
        
        {/* Upload Modal */}
        {isUploadOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Upload Your Artwork</h2>
                  <button onClick={() => setIsUploadOpen(false)} className="text-gray-500 hover:text-black">
                    <X size={24} />
                  </button>
                </div>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                      Title
                    </label>
                    <input type="text" id="title" className="input" />
                  </div>
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                      Category
                    </label>
                    <select id="category" className="input">
                      {categories.filter(c => c.value !== 'all').map(category => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea id="description" rows={3} className="input" />
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">
                      Drag and drop your image here, or{' '}
                      <label className="text-black font-medium cursor-pointer">
                        browse
                        <input type="file" className="hidden" />
                      </label>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Supports: JPG, PNG, GIF (Max 5MB)
                    </p>
                  </div>
                  <div className="flex justify-end space-x-3">
                    <button 
                      type="button"
                      onClick={() => setIsUploadOpen(false)}
                      className="btn border border-gray-300 text-gray-700 hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Upload Artwork
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
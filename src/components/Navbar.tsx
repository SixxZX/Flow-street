import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, SprayCan as Spraypaint, MapPin, ImageIcon, Languages } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  const navLinks = [
    { name: 'Início', path: '/', icon: <Spraypaint size={20} /> },
    { name: 'Mapa de Batalhas', path: '/battle-map', icon: <MapPin size={20} /> },
    { name: 'Galeria', path: '/gallery', icon: <ImageIcon size={20} /> },
    { name: 'Tradutor', path: '/translator', icon: <Languages size={20} /> }
  ];
  
  const toggleMenu = () => setIsOpen(!isOpen);
  
  return (
    <nav className="bg-black text-white shadow-md sticky top-0 z-50">
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-bold text-2xl flex items-center space-x-2">
            <Spraypaint size={28} className="text-white" />
            <span>FLOW STREET</span>
          </Link>
          
          {/* Menu desktop */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-1 hover:text-gray-300 transition-colors duration-200 ${
                  location.pathname === link.path ? 'border-b-2 border-white' : ''
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
          
          {/* Botão do menu mobile */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={toggleMenu}
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Menu mobile */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 border-t border-gray-700 pt-4">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-2 py-2 ${
                  location.pathname === link.path ? 'text-white font-medium' : 'text-gray-300'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
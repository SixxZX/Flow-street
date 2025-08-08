import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md max-w-md w-full text-center p-8">
        <h1 className="text-6xl font-bold mb-2">404</h1>
        <h2 className="text-2xl font-medium mb-4">Página Não Encontrada</h2>
        <p className="text-gray-600 mb-8">
          A página que você está procurando pode ter sido removida ou está temporariamente indisponível.
        </p>
        <Link 
          to="/" 
          className="btn btn-primary inline-flex items-center"
        >
          <Home size={18} className="mr-2" />
          <span>Voltar ao Início</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
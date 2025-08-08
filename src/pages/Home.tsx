import { Link } from 'react-router-dom';
import { MapPin, ImageIcon, Languages, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-gray-100 text-black">
      {/* Seção Hero */}
      <section className="relative bg-black text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Onde a Cultura Urbana <span className="border-b-4 border-white">Flui</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Conecte-se com batalhas de rima, arte de rua e cultura do graffiti
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/battle-map" className="btn btn-outline border-2 flex items-center space-x-2">
                <span>Explorar Mapa de Batalhas</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-gray-100 to-transparent"></div>
      </section>

      {/* Seção de Recursos */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Descubra o Flow Street</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 hover:translate-y-[-5px]">
              <div className="rounded-full bg-black p-3 inline-block mb-4">
                <MapPin size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Mapa de Batalhas</h3>
              <p className="text-gray-700 mb-4">
                Encontre e mapeie batalhas de rima na sua região. Junte-se à comunidade e mostre seu talento.
              </p>
              <Link to="/battle-map" className="inline-flex items-center text-black font-medium hover:underline">
                <span>Explorar Batalhas</span>
                <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>

            <div className="card p-8 hover:translate-y-[-5px]">
              <div className="rounded-full bg-black p-3 inline-block mb-4">
                <ImageIcon size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Galeria de Arte</h3>
              <p className="text-gray-700 mb-4">
                Mostre sua arte urbana ou explore criações de artistas de rua de todo o Brasil.
              </p>
              <Link to="/gallery" className="inline-flex items-center text-black font-medium hover:underline">
                <span>Ver Galeria</span>
                <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>

            <div className="card p-8 hover:translate-y-[-5px]">
              <div className="rounded-full bg-black p-3 inline-block mb-4">
                <Languages size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Tradutor de Pixo</h3>
              <p className="text-gray-700 mb-4">
                Decodifique a arte de rua com nosso tradutor revolucionário. Entenda as mensagens por trás da arte.
              </p>
              <Link to="/translator" className="inline-flex items-center text-black font-medium hover:underline">
                <span>Usar Tradutor</span>
                <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Seção CTA */}
      <section className="py-16 bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Junte-se à Comunidade Flow Street</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Conecte-se com artistas, MCs e entusiastas da cultura de rua de todo o Brasil.
          </p>
          <button className="btn bg-white text-black hover:bg-gray-200 font-bold">
            Cadastre-se Agora
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
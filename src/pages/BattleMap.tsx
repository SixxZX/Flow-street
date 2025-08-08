import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Calendar, Clock, Mic, MapPin } from 'lucide-react';

interface BattleEvent {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  position: [number, number];
  participants: string[];
}

const BattleMap = () => {
  const [battles, setBattles] = useState<BattleEvent[]>([]);
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<BattleEvent>>({
    title: '',
    description: '',
    date: '',
    time: '',
    participants: [],
  });
  const [loading, setLoading] = useState(true);

  // Mock data loading effect
  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setBattles([
        {
          id: 1,
          title: 'aaaaaa',
          description: 'Weekly freestyle battle in the heart of downtown',
          date: '2025-07-15',
          time: '20:00',
          position: [-23.581314, -46.638393], // NYC coordinates
          participants: ['MC Flash', 'Lyrical Storm', 'Verse Master'],
        },
        {
          id: 2,
          title: 'Park Cypher',
          description: 'Open mic freestyle session at Central Park',
          date: '2025-07-20',
          time: '16:00',
          position: [-23.508807, -46.865913], // Central Park coordinates
          participants: ['Flow Queen', 'Rhythm King', 'Beat Breaker'],
        },
        {
          id: 3,
          title: 'Subway Sessions',
          description: 'Underground battle at the abandoned subway station',
          date: '2025-07-25',
          time: '22:00',
          position: [4-23.572235, -46.589124], // Random NYC area
          participants: ['Urban Legend', 'Metro MC', 'Track Master'],
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.date || !newEvent.time) return;

    // In a real app, we would send this to an API
    const createdEvent: BattleEvent = {
      id: battles.length + 1,
      title: newEvent.title || '',
      description: newEvent.description || '',
      date: newEvent.date || '',
      time: newEvent.time || '',
      // This would typically come from clicking on the map
      position: [40.7128, -74.006], // Default to NYC for demo
      participants: newEvent.participants || [],
    };

    setBattles([...battles, createdEvent]);
    setIsAddingEvent(false);
    setNewEvent({
      title: '',
      description: '',
      date: '',
      time: '',
      participants: [],
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewEvent({
      ...newEvent,
      [name]: value,
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container-custom py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Mapa de Batalhas</h1>
          <p className="text-gray-700">
          Descubra e participe de batalhas de rima que estão acontecendo perto de você. Encontre sua próxima oportunidade para mostrar suas habilidades.
          </p>
          <div className="mt-4">
            <button
              onClick={() => setIsAddingEvent(!isAddingEvent)}
              className="btn btn-primary"
            >
              {isAddingEvent ? 'Cancelar' : 'Adicionar nova batalha'}
            </button>
          </div>
        </div>

        {isAddingEvent && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8 transition-all">
            <h2 className="text-xl font-bold mb-4">Adiconar uma nova batalha de rima</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="title"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                   Título do Evento
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={newEvent.title}
                    onChange={handleInputChange}
                    className="input"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Data
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={newEvent.date}
                      onChange={handleInputChange}
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="time"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Horas
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      value={newEvent.time}
                      onChange={handleInputChange}
                      className="input"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Descrição
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={newEvent.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="input"
                />
              </div>
              <div>
                <label
                  htmlFor="participants"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Participantes
                </label>
                <input
                  type="text"
                  id="participants"
                  name="participants"
                  value={newEvent.participants?.join(', ')}
                  onChange={(e) =>
                    setNewEvent({
                      ...newEvent,
                      participants: e.target.value
                        .split(',')
                        .map((p) => p.trim()),
                    })
                  }
                  className="input"
                  placeholder="MC Name, Another MC, etc."
                />
              </div>
              <div className="text-right mt-4">
                <button type="submit" className="btn btn-primary">
                  Adicionar Evento de Batalha
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black mx-auto mb-4"></div>
              <p>Carregando Mapa...</p>
            </div>
          ) : (
            <div className="h-[600px] relative">
              <MapContainer
                center={[-23.545000, -46.638333]}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {battles.map((battle) => (
                  <Marker key={battle.id} position={battle.position}>
                    <Popup>
                      <div className="p-1">
                        <h3 className="font-bold text-lg">{battle.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {battle.description}
                        </p>
                        <div className="flex items-center text-sm mb-1">
                          <Calendar size={14} className="mr-1" />
                          <span>{battle.date}</span>
                        </div>
                        <div className="flex items-center text-sm mb-2">
                          <Clock size={14} className="mr-1" />
                          <span>{battle.time}</span>
                        </div>
                        <div className="text-sm">
                          <strong>Featured MCs:</strong>
                          <ul className="list-disc list-inside">
                            {battle.participants.map((participant, idx) => (
                              <li key={idx}>{participant}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {battles.map((battle) => (
            <div key={battle.id} className="card hover:translate-y-[-5px]">
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2">{battle.title}</h3>
                <p className="text-gray-600 mb-4">{battle.description}</p>
                <div className="flex items-center text-gray-500 mb-2">
                  <Calendar size={16} className="mr-2" />
                  <span>{battle.date}</span>
                </div>
                <div className="flex items-center text-gray-500 mb-2">
                  <Clock size={16} className="mr-2" />
                  <span>{battle.time}</span>
                </div>
                <div className="flex items-center text-gray-500 mb-2">
                  <MapPin size={16} className="mr-2" />
                  <span>Location Pin on Map</span>
                </div>
                <div className="flex items-center text-gray-500">
                  <Mic size={16} className="mr-2" />
                  <span>{battle.participants.length} MCs</span>
                </div>
              </div>
              <div className="bg-black text-white px-6 py-3">
                <button className="w-full text-center font-medium">
                  Entrar na batalha
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BattleMap;


import { useState, useEffect } from 'react';

interface Notification {
  id: number;
  name: string;
  action: string;
  platform: string;
  time: string;
  type: 'purchase' | 'bonus' | 'urgency';
  bonus?: string;
  logo?: string;
  icon?: string;
  service?: string;
  location?: string;
}

export default function PurchaseNotification() {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const notifications = [
    {
      id: 1,
      name: 'Carlos Eduardo Silva',
      location: 'São Paulo, SP',
      service: '1.000 Seguidores Instagram',
      platform: 'Instagram',
      action: 'comprou',
      time: 'há 2 minutos',
      type: 'purchase' as const,
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
    },
    {
      id: 2,
      name: 'Maria Fernanda Santos',
      location: 'Rio de Janeiro, RJ',
      service: '500 Curtidas TikTok',
      platform: 'TikTok',
      action: 'adquiriu',
      time: 'há 4 minutos',
      type: 'purchase' as const,
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png'
    },
    {
      id: 3,
      name: 'João Pedro Oliveira',
      location: 'Belo Horizonte, MG',
      service: '2.000 Visualizações YouTube',
      platform: 'YouTube',
      action: 'comprou',
      time: 'há 1 minuto',
      type: 'purchase' as const,
      icon: 'ri-youtube-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png'
    },
    {
      id: 4,
      name: 'Ana Carolina Costa',
      location: 'Brasília, DF',
      service: '1.000 Curtidas Facebook',
      platform: 'Facebook',
      action: 'adquiriu',
      time: 'há 3 minutos',
      type: 'purchase' as const,
      icon: 'ri-facebook-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png'
    },
    {
      id: 5,
      name: 'Pedro Henrique Lima',
      location: 'Salvador, BA',
      service: '2.000 Seguidores Instagram',
      platform: 'Instagram',
      action: 'comprou',
      time: 'há 5 minutos',
      type: 'purchase' as const,
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
    },
    {
      id: 6,
      name: 'Lucia Aparecida Ferreira',
      location: 'Fortaleza, CE',
      service: '1.000 Visualizações TikTok',
      platform: 'TikTok',
      action: 'adquiriu',
      time: 'há 2 minutos',
      type: 'purchase' as const,
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png'
    },
    {
      id: 7,
      name: 'Rafael Augusto Mendes',
      location: 'Curitiba, PR',
      service: '500 Inscritos YouTube',
      platform: 'YouTube',
      action: 'comprou',
      time: 'há 1 minuto',
      type: 'purchase' as const,
      icon: 'ri-youtube-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png'
    },
    {
      id: 8,
      name: 'Camila Rodrigues Alves',
      location: 'Porto Alegre, RS',
      service: '3.000 Curtidas Instagram Brasileiras',
      platform: 'Instagram',
      action: 'adquiriu',
      time: 'há 4 minutos',
      type: 'purchase' as const,
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
    },
    {
      id: 9,
      name: 'Bruno Henrique Souza',
      location: 'Recife, PE',
      service: '1.000 Seguidores X (Twitter)',
      platform: 'X',
      action: 'comprou',
      time: 'há 3 minutos',
      type: 'purchase' as const,
      icon: 'ri-twitter-x-fill'
    },
    {
      id: 10,
      name: 'Juliana Cristina Barbosa',
      location: 'Goiânia, GO',
      service: '2.000 Seguidores Facebook',
      platform: 'Facebook',
      action: 'adquiriu',
      time: 'há 2 minutos',
      type: 'purchase' as const,
      icon: 'ri-facebook-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png'
    },
    {
      id: 11,
      name: 'Thiago Alexandre Pereira',
      location: 'Manaus, AM',
      service: '5.000 Visualizações Instagram',
      platform: 'Instagram',
      action: 'comprou',
      time: 'há 1 minuto',
      type: 'purchase' as const,
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
    },
    {
      id: 12,
      name: 'Fernanda Beatriz Rocha',
      location: 'Belém, PA',
      service: '1.500 Seguidores Kwai',
      platform: 'Kwai',
      action: 'adquiriu',
      time: 'há 5 minutos',
      type: 'purchase' as const,
      icon: 'ri-video-fill'
    },
    {
      id: 13,
      name: 'Gabriel Fernando Martins',
      location: 'Campo Grande, MS',
      service: '2.000 Curtidas TikTok',
      platform: 'TikTok',
      action: 'comprou',
      time: 'há 3 minutos',
      type: 'purchase' as const,
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png'
    },
    {
      id: 14,
      name: 'Larissa Vitória Gomes',
      location: 'Vitória, ES',
      service: '1.000 Curtidas YouTube',
      platform: 'YouTube',
      action: 'adquiriu',
      time: 'há 2 minutos',
      type: 'purchase' as const,
      icon: 'ri-youtube-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png'
    },
    {
      id: 15,
      name: 'Rodrigo Mateus Cardoso',
      location: 'Florianópolis, SC',
      service: '500 Retweets X (Twitter)',
      platform: 'X',
      action: 'comprou',
      time: 'há 4 minutos',
      type: 'purchase' as const,
      icon: 'ri-twitter-x-fill'
    },
    {
      id: 16,
      name: 'Isabela Cristiane Nunes',
      location: 'Aracaju, SE',
      service: '3.000 Seguidores Instagram',
      platform: 'Instagram',
      action: 'adquiriu',
      time: 'há 1 minuto',
      type: 'purchase' as const,
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
    },
    {
      id: 17,
      name: 'Leonardo José Ribeiro',
      location: 'Teresina, PI',
      service: '5.000 Curtidas Instagram Mundiais',
      platform: 'Instagram',
      action: 'comprou',
      time: 'há 3 minutos',
      type: 'purchase' as const,
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
    },
    {
      id: 18,
      name: 'Patrícia Helena Castro',
      location: 'João Pessoa, PB',
      service: '2.000 Visualizações Facebook',
      platform: 'Facebook',
      action: 'adquiriu',
      time: 'há 2 minutos',
      type: 'purchase' as const,
      icon: 'ri-facebook-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png'
    },
    {
      id: 19,
      name: 'Vinicius Roberto Dias',
      location: 'Natal, RN',
      service: '1.000 Seguidores TikTok',
      platform: 'TikTok',
      action: 'comprou',
      time: 'há 5 minutos',
      type: 'purchase' as const,
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png'
    },
    {
      id: 20,
      name: 'Amanda Caroline Freitas',
      location: 'Maceió, AL',
      service: '300 Inscritos YouTube',
      platform: 'YouTube',
      action: 'adquiriu',
      time: 'há 1 minuto',
      type: 'purchase' as const,
      icon: 'ri-youtube-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png'
    }
  ];

  const getIcon = (platform: string) => {
    switch (platform) {
      case 'Instagram':
        return (
          <img 
            src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png"
            alt="Instagram Logo"
            className="w-6 h-6 object-contain"
          />
        );
      case 'Facebook':
        return (
          <img 
            src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png"
            alt="Facebook Logo"
            className="w-6 h-6 object-contain"
          />
        );
      case 'TikTok':
        return (
          <img 
            src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png"
            alt="TikTok Logo"
            className="w-6 h-6 object-contain"
          />
        );
      case 'YouTube':
        return (
          <img 
            src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png"
            alt="YouTube Logo"
            className="w-6 h-6 object-contain"
          />
        );
      case 'X':
        return <i className="ri-twitter-x-fill text-black text-lg"></i>;
      case 'Kwai':
        return <i className="ri-video-fill text-orange-500 text-lg"></i>;
      default:
        return <i className="ri-shopping-cart-line text-blue-500 text-lg"></i>;
    }
  };

  const platformColors: { [key: string]: string } = {
    "Instagram": "from-purple-500 to-pink-500",
    "TikTok": "from-black to-red-500",
    "YouTube": "from-red-500 to-red-600", 
    "Facebook": "from-blue-600 to-blue-700",
    "X": "from-gray-800 to-black",
    "Kwai": "from-orange-500 to-yellow-500"
  };

  const getNotificationStyle = (type: string) => {
    switch (type) {
      case 'bonus':
        return {
          bg: 'bg-gradient-to-r from-green-500 to-emerald-500',
          border: 'border-green-200',
          icon: 'ri-gift-line',
          pulse: 'animate-pulse'
        };
      case 'urgency':
        return {
          bg: 'bg-gradient-to-r from-red-500 to-orange-500',
          border: 'border-red-200',
          icon: 'ri-time-line',
          pulse: 'animate-bounce'
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-green-500 to-emerald-500',
          border: 'border-green-200',
          icon: 'ri-check-line',
          pulse: 'animate-pulse'
        };
    }
  };

  useEffect(() => {
    const showNotification = () => {
      const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
      setCurrentNotification(randomNotification);
      setIsVisible(true);

      // Hide after 6 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 6000);
    };

    // Show first notification after 10 seconds
    const initialTimer = setTimeout(showNotification, 10000);

    // Then show notifications every 10 minutes (600000ms)
    const interval = setInterval(() => {
      showNotification();
    }, 600000); // 10 minutes = 600000ms

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!currentNotification || !isVisible) return null;

  const notificationStyle = getNotificationStyle(currentNotification.type);

  return (
    <div className={`fixed bottom-6 left-6 z-50 transform transition-all duration-500 ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
    }`}>
      <div className={`bg-white rounded-2xl shadow-2xl border-2 ${notificationStyle.border} p-4 max-w-sm backdrop-blur-sm`}>
        <div className="flex items-center space-x-3">
          {/* Icon */}
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-50 border-2 border-gray-100">
            {getIcon(currentNotification.platform)}
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-green-600 uppercase tracking-wide">Compra Realizada</span>
            </div>
            
            <p className="text-sm text-gray-900 font-medium leading-tight">
              <span className="font-bold text-blue-600">{currentNotification.name}</span> {currentNotification.action}
            </p>
            
            <p className="text-sm text-gray-700 font-semibold mt-1">
              {currentNotification.service}
            </p>
            
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500">{currentNotification.location}</p>
              <p className="text-xs text-gray-400">{currentNotification.time}</p>
            </div>
          </div>
          
          {/* Close Button */}
          <button 
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
          >
            <i className="ri-close-line text-sm"></i>
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-3 w-full bg-gray-100 rounded-full h-1.5">
          <div 
            className={`${notificationStyle.bg} h-1.5 rounded-full ${notificationStyle.pulse}`}
            style={{ width: '75%' }}
          ></div>
        </div>
      </div>
    </div>
  );
}

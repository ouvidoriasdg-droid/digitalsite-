import { useState } from 'react';

export default function ServicesSection() {
  const [activeMainTab, setActiveMainTab] = useState('instagram');

  const scrollToPackages = (networkType: string) => {
    // Dispatch custom event to change the active tab in PackagesSection
    window.dispatchEvent(new CustomEvent('changePackageTab', { 
      detail: { network: networkType } 
    }));
    
    // Scroll directly to the specific network section
    setTimeout(() => {
      const element = document.getElementById(`packages-${networkType}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        // Fallback to general packages section
        const fallbackElement = document.getElementById('pacotes');
        if (fallbackElement) {
          fallbackElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 100);
  };

  const services = [
    {
      name: 'Instagram',
      networkType: 'instagram',
      description: 'Seguidores, curtidas, visualizações e comentários reais',
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50',
      borderColor: 'border-purple-200',
      features: ['Seguidores Brasileiros', 'Entrega em 24h', 'Garantia de Reposição', 'Suporte 24/7']
    },
    {
      name: 'Facebook',
      networkType: 'facebook',
      description: 'Curtidas em páginas, posts e seguidores engajados',
      icon: 'ri-facebook-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
      gradient: 'from-blue-600 to-blue-700',
      bgGradient: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      features: ['Curtidas Reais', 'Seguidores Ativos', 'Alcance Orgânico', 'Relatórios Detalhados']
    },
    {
      name: 'TikTok',
      networkType: 'tiktok',
      description: 'Visualizações, curtidas e seguidores para viral',
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      gradient: 'from-gray-900 to-red-600',
      bgGradient: 'from-gray-50 to-red-50',
      borderColor: 'border-gray-200',
      features: ['Visualizações Rápidas', 'Algoritmo Friendly', 'Engajamento Real', 'Crescimento Viral']
    },
    {
      name: 'YouTube',
      networkType: 'youtube',
      description: 'Visualizações, inscritos e curtidas em vídeos',
      icon: 'ri-youtube-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
      gradient: 'from-red-600 to-red-700',
      bgGradient: 'from-red-50 to-red-100',
      borderColor: 'border-red-200',
      features: ['Visualizações Reais', 'Inscritos Ativos', 'Tempo de Exibição', 'Monetização Segura']
    },
    {
      name: 'Twitter',
      networkType: 'x',
      description: 'Seguidores, retweets e curtidas estratégicas',
      icon: 'ri-twitter-x-fill',
      gradient: 'from-gray-800 to-gray-900',
      bgGradient: 'from-gray-50 to-gray-100',
      borderColor: 'border-gray-200',
      features: ['Seguidores Reais', 'Engajamento Alto', 'Alcance Global', 'Trending Topics']
    },
    {
      name: 'Kwai',
      networkType: 'kwai',
      description: 'Visualizações, curtidas e seguidores para crescimento',
      icon: 'ri-video-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/a48a96e0421bbbe593d799dd9e35c24c.png',
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100',
      borderColor: 'border-orange-200',
      features: ['Visualizações Rápidas', 'Algoritmo Friendly', 'Engajamento Real', 'Crescimento Viral']
    }
  ];

  return (
    <section id="servicos" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Nossos <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">Serviços</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-3 sm:mb-4 px-2">
            Oferecemos crescimento real e seguro para todas as principais redes sociais
          </p>
          <p className="text-base sm:text-lg font-semibold text-sky-600 px-2">
            "Escolha sua rede social e veja nossos pacotes especiais!"
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {services.map((service) => (
            <div
              key={service.name}
              className="relative group cursor-pointer"
              onClick={() => scrollToPackages(service.networkType)}
            >
              <div className={`bg-gradient-to-br ${service.bgGradient} border-2 ${service.borderColor} rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full transition-all duration-300 hover:shadow-2xl hover:scale-105`}>
                {/* Icon */}
                <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${service.gradient} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {(service.name === 'Instagram' || service.name === 'Facebook' || service.name === 'TikTok' || service.name === 'YouTube' || service.name === 'Kwai') && service.logo ? (
                    <img 
                      src={service.logo} 
                      alt={`${service.name} Logo`} 
                      className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                    />
                  ) : (
                    <i className={`${service.icon} text-white text-2xl sm:text-3xl`}></i>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">{service.name}</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-xs sm:text-sm text-gray-700">
                      <div className={`w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0`}>
                        {(service.name === 'Instagram' || service.name === 'Facebook' || service.name === 'TikTok' || service.name === 'YouTube' || service.name === 'Kwai') && service.logo ? (
                          <img 
                            src={service.logo} 
                            alt={`${service.name} Logo`} 
                            className="w-3 h-3 sm:w-4 sm:h-4 object-contain"
                          />
                        ) : (
                          <i className={`${service.icon} text-white text-xs sm:text-sm`}></i>
                        )}
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => scrollToPackages(service.networkType)}
                  className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white font-bold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap text-sm sm:text-base`}
                >
                  Ver Pacotes {service.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-2 border-sky-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
            Pronto para Crescer nas Redes Sociais?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-2">
            Escolha sua rede social favorita e veja nossos pacotes especiais com preços promocionais
          </p>
          <button
            onClick={() => scrollToPackages('instagram')}
            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap text-sm sm:text-base"
          >
            <i className="ri-arrow-down-line mr-2"></i>
            Ver Todos os Pacotes
          </button>
        </div>
      </div>
    </section>
  );
}

import Button from '../../../components/base/Button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Neural Network Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-blue-300 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-blue-400 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-blue-300 rounded-full"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border border-blue-400 rounded-full"></div>
        
        {/* Connecting lines */}
        <svg className="absolute inset-0 w-full h-full">
          <line x1="10%" y1="20%" x2="80%" y2="40%" stroke="#3A9DFF" strokeWidth="1" opacity="0.3" />
          <line x1="25%" y1="70%" x2="70%" y2="30%" stroke="#3A9DFF" strokeWidth="1" opacity="0.3" />
          <line x1="15%" y1="50%" x2="85%" y2="80%" stroke="#3A9DFF" strokeWidth="1" opacity="0.3" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen py-12 sm:py-16 lg:py-20">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-200 rounded-full">
              <i className="ri-rocket-line text-blue-600 mr-2"></i>
              <span className="text-xs sm:text-sm font-medium text-blue-700">
                #1 Plataforma de Crescimento Digital no Brasil
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-gray-900">Transforme Suas</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 bg-clip-text text-transparent">
                Redes Sociais
              </span>
              <br />
              <span className="text-gray-900">em Máquinas de</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 bg-clip-text text-transparent">
                Sucesso
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Transforme seu perfil em uma máquina de crescimento! Ganhe seguidores reais, aumente suas curtidas e visualizações, e torne-se uma referência nas redes sociais com nossos serviços especializados.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8">
              <a
                href="https://payment.ticto.app/O3A0B4747"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 text-white font-bold rounded-xl transition-all duration-500 shadow-2xl hover:shadow-blue-500/50 text-center overflow-hidden transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-sky-400/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex items-center justify-center space-x-2 sm:space-x-3">
                  <div className="w-8 sm:w-10 h-8 sm:h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                    <i className="ri-instagram-fill text-lg sm:text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="text-sm sm:text-base lg:text-lg font-bold">🚀 100 Seguidores Instagram</div>
                    <div className="text-xs sm:text-sm opacity-90">Apenas R$ 12,90 - Oferta Especial!</div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                <div className="absolute -top-1 -right-1 w-5 sm:w-6 h-5 sm:h-6 bg-green-400 rounded-full flex items-center justify-center animate-pulse">
                  <i className="ri-check-line text-white text-xs"></i>
                </div>
              </a>
              
              <Button
                href="https://wa.me/5575991413321?text=Olá! Vim do site e gostaria de falar com um especialista sobre crescimento digital. Podem me atender?"
                variant="outline"
                className="group relative px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-600 via-green-700 to-emerald-700 hover:from-green-700 hover:via-emerald-700 hover:to-emerald-800 text-white font-bold rounded-xl transition-all duration-500 shadow-2xl hover:shadow-green-500/50 text-center overflow-hidden transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-emerald-400/20 to-green-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex items-center justify-center space-x-2 sm:space-x-3">
                  <div className="w-8 sm:w-10 h-8 sm:h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <i className="ri-whatsapp-fill text-lg sm:text-xl"></i>
                  </div>
                  <div className="text-left">
                    <div className="text-sm sm:text-base lg:text-lg font-bold">💬 Falar com Especialista</div>
                    <div className="text-xs sm:text-sm opacity-90">Atendimento Personalizado 24h</div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                <div className="absolute -top-1 -right-1 w-5 sm:w-6 h-5 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                  <i className="ri-message-3-fill text-white text-xs"></i>
                </div>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8 border-t border-gray-100">
              <div className="text-center">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600 mb-1">+50.000</div>
                <div className="text-xs sm:text-sm text-gray-600">Clientes Satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600 mb-1">24h</div>
                <div className="text-xs sm:text-sm text-gray-600">Entrega Garantida</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600 mb-1">100%</div>
                <div className="text-xs sm:text-sm text-gray-600">Seguro & Confiável</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative mt-8 lg:mt-0">
            {/* Main Image */}
            <div className="relative z-10">
              <img 
                src="https://readdy.ai/api/search-image?query=Real%20beautiful%20young%20Brazilian%20woman%20influencer%20sitting%20in%20modern%20bright%20room%20using%20smartphone%20with%20Instagram%20app%20open%20on%20screen%2C%20surrounded%20by%20floating%20social%20media%20interaction%20elements%20like%20hearts%2C%20likes%2C%20comments%2C%20follow%20notifications%2C%20share%20icons%2C%20and%20engagement%20bubbles%2C%20professional%20content%20creator%20workspace%20with%20ring%20light%20and%20camera%20equipment%20visible%2C%20person%20genuinely%20smiling%20while%20checking%20real%20Instagram%20followers%20and%20engagement%20metrics%2C%20digital%20interaction%20elements%20floating%20around%20her%20in%203D%20space%2C%20modern%20lifestyle%20blogger%20setup%20with%20plants%20and%20aesthetic%20home%20decor%2C%20warm%20natural%20lighting%20creating%20professional%20photography%20atmosphere%2C%20authentic%20social%20media%20engagement%20visualization%20with%20realistic%20UI%20elements&width=600&height=700&seq=real-woman-social-media&orientation=portrait"
                alt="Influencer rodeada de interações das redes sociais"
                className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-2xl object-cover"
              />
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-3 sm:-top-6 -left-3 sm:-left-6 w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 bg-gradient-to-r from-blue-500 to-sky-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
              <i className="ri-instagram-fill text-white text-lg sm:text-xl lg:text-2xl"></i>
            </div>

            <div className="absolute top-12 sm:top-20 -right-3 sm:-right-6 w-14 sm:w-16 lg:w-20 h-14 sm:h-16 lg:h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png"
                alt="TikTok Logo"
                className="w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 object-contain"
              />
            </div>

            <div className="absolute -bottom-3 sm:-bottom-6 left-6 sm:left-10 w-18 sm:w-24 lg:w-28 h-18 sm:h-24 lg:h-28 bg-gradient-to-r from-red-500 to-red-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png"
                alt="YouTube Logo"
                className="w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 object-contain"
              />
            </div>

            {/* Stats Cards */}
            <div className="absolute top-1/4 -left-4 sm:-left-8 bg-white rounded-lg sm:rounded-xl shadow-lg p-2 sm:p-4 border border-gray-100">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-2 sm:w-3 h-2 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-gray-900">+2.847</div>
                  <div className="text-xs text-gray-600 hidden sm:block">Seguidores hoje</div>
                  <div className="text-xs text-gray-600 sm:hidden">Hoje</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-1/4 -right-4 sm:-right-8 bg-white rounded-lg sm:rounded-xl shadow-lg p-2 sm:p-4 border border-gray-100">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-2 sm:w-3 h-2 sm:h-3 bg-blue-400 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-gray-900">+15.2k</div>
                  <div className="text-xs text-gray-600 hidden sm:block">Curtidas/hora</div>
                  <div className="text-xs text-gray-600 sm:hidden">Curtidas</div>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-sky-400/10 rounded-2xl sm:rounded-3xl blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-blue-400 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-blue-400 rounded-full mt-1 sm:mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}

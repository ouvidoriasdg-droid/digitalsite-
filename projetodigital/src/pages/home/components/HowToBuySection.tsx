
const HowToBuySection = () => {
  const scrollToPackages = () => {
    const packagesSection = document.getElementById('pacotes');
    if (packagesSection) {
      packagesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Como <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-600">Comprar</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Processo simples e seguro em apenas 4 passos. Comece a crescer nas redes sociais hoje mesmo!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* Passo 1 */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-2xl p-6 sm:p-8 text-center h-full border border-blue-100">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  1
                </div>
              </div>
              <div className="mb-6 mt-4">
                <img
                  alt="Escolha seu pacote de crescimento nas redes sociais"
                  className="w-full h-32 object-cover rounded-lg"
                  src="https://readdy.ai/api/search-image?query=Modern%20smartphone%20displaying%20social%20media%20package%20selection%20interface%2C%20clean%20blue%20and%20white%20design%2C%20Instagram%20and%20TikTok%20icons%2C%20pricing%20cards%20on%20screen%2C%20professional%20mobile%20app%20design%2C%20gradient%20blue%20background%2C%20user%20selecting%20growth%20package&width=300&height=200&seq=step-1-package&orientation=landscape"
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                Escolha seu Pacote
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Selecione o pacote ideal para suas necessidades e objetivos de crescimento
              </p>
            </div>
          </div>

          {/* Passo 2 */}
          <div className="relative">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 sm:p-8 text-center h-full border border-green-100">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  2
                </div>
              </div>
              <div className="mb-6 mt-4">
                <img
                  alt="Sistema de pagamento seguro com SSL"
                  className="w-full h-32 object-cover rounded-lg"
                  src="https://readdy.ai/api/search-image?query=Secure%20payment%20system%20interface%20on%20mobile%20device%2C%20SSL%20security%20badges%2C%20credit%20card%20and%20PIX%20payment%20options%2C%20green%20security%20indicators%2C%20encrypted%20transaction%20screen%2C%20professional%20fintech%20design%2C%20trust%20symbols&width=300&height=200&seq=step-2-payment&orientation=landscape"
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                Faça o Pagamento
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Pagamento 100% seguro via PIX, cartão ou boleto. Proteção SSL garantida
              </p>
            </div>
          </div>

          {/* Passo 3 */}
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 sm:p-8 text-center h-full border border-purple-100">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  3
                </div>
              </div>
              <div className="mb-6 mt-4">
                <img
                  alt="Compartilhamento de link do Instagram"
                  className="w-full h-32 object-cover rounded-lg"
                  src="https://readdy.ai/api/search-image?query=Person%20sharing%20Instagram%20profile%20link%20on%20smartphone%2C%20Instagram%20interface%20visible%2C%20copy%20link%20button%20highlighted%2C%20social%20media%20sharing%20concept%2C%20purple%20gradient%20background%2C%20modern%20mobile%20app%20design%2C%20user%20interaction&width=300&height=200&seq=step-3-link&orientation=landscape"
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                Envie seu Link
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Compartilhe o link do seu perfil conosco para iniciarmos o trabalho
              </p>
            </div>
          </div>

          {/* Passo 4 */}
          <div className="relative">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 sm:p-8 text-center h-full border border-orange-100">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  4
                </div>
              </div>
              <div className="mb-6 mt-4">
                <img
                  alt="Dashboard com métricas de crescimento"
                  className="w-full h-32 object-cover rounded-lg"
                  src="https://readdy.ai/api/search-image?query=Social%20media%20analytics%20dashboard%20showing%20growth%20metrics%2C%20follower%20increase%20charts%2C%20engagement%20statistics%2C%20Instagram%20and%20TikTok%20performance%20data%2C%20orange%20gradient%20design%2C%20professional%20analytics%20interface%2C%20success%20indicators&width=300&height=200&seq=step-4-results&orientation=landscape"
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                Receba os Resultados
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Acompanhe o crescimento em tempo real e veja seus resultados chegarem
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={scrollToPackages}
            className="bg-gradient-to-r from-blue-600 to-sky-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-sky-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
          >
            Ver Pacotes
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowToBuySection;

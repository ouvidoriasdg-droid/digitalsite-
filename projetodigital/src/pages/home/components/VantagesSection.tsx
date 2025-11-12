
export default function VantagesSection() {
  const vantagens = [
    {
      icon: 'ri-trophy-line',
      title: 'Experiência e Resultados',
      description: 'Somos a maior agência do Brasil especializada em serviços de crescimento e engajamento nas redes sociais. Estamos no mercado há 8 anos. Já tivemos mais de 50.000 clientes. Também tivemos mais de 10 milhões de seguidores, curtidas e visualizações entregues.',
      color: 'blue',
      stats: [
        { number: '8', label: 'Anos no Mercado' },
        { number: '+50k', label: 'Clientes Atendidos' },
        { number: '+10M', label: 'Seguidores Entregues' }
      ]
    },
    {
      icon: 'ri-customer-service-2-line',
      title: 'Suporte e Disponibilidade',
      description: 'A SuperDigitalGram tem uma equipe de especialistas disponível todos os dias, das 07:00 às 22:00. Eles estão prontos para ajudar com suas dúvidas, garantir a entrega dos seguidores e repor também, se necessário.',
      color: 'green',
      features: [
        'Atendimento 07h às 22h',
        'WhatsApp 24 horas',
        'Reposição garantida',
        'Suporte especializado'
      ]
    },
    {
      icon: 'ri-book-open-line',
      title: 'E-book Método SuperDigital',
      description: 'Ao realizar a compra você também recebe de presente o livro digital: Método SuperDigital – Decifrando as Redes Sociais. Com técnicas, estratégias e dicas para aumentar seu engajamento, crescer sua presença na internet e também atrair novos seguidores.',
      color: 'purple',
      benefits: [
        'Estratégias exclusivas',
        'Técnicas comprovadas',
        'Dicas de engajamento',
        'Crescimento orgânico'
      ]
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Segurança e Qualidade',
      description: 'Na SuperDigitalGram, não é necessário fornecer a senha da sua conta e não há risco algum. Nenhum cliente teve sua conta bloqueada ou banida devido aos nossos serviços. Métodos 100% seguros e aprovados.',
      color: 'orange',
      guarantees: [
        'Sem senha necessária',
        'Zero risco de ban',
        'Métodos seguros',
        'Garantia total'
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        icon: 'bg-blue-100 text-blue-600',
        title: 'text-blue-600',
        accent: 'text-blue-600'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        icon: 'bg-green-100 text-green-600',
        title: 'text-green-600',
        accent: 'text-green-600'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        icon: 'bg-purple-100 text-purple-600',
        title: 'text-purple-600',
        accent: 'text-purple-600'
      },
      orange: {
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        icon: 'bg-orange-100 text-orange-600',
        title: 'text-orange-600',
        accent: 'text-orange-600'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center bg-blue-100 border-2 border-blue-200 rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-4 sm:mb-6">
            <i className="ri-vip-crown-line text-blue-600 mr-2 text-lg sm:text-xl"></i>
            <span className="text-blue-700 font-bold text-base sm:text-lg">EXCLUSIVO PARA CLIENTES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Vantagens que só Clientes da <span className="text-blue-600">SuperDigitalGram</span> têm
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto">
            Descubra os benefícios exclusivos que fazem da SuperDigitalGram a escolha número 1 
            de mais de 50 mil clientes em todo o Brasil. Experiência, qualidade e resultados garantidos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {vantagens.map((vantagem, index) => {
            const colorClasses = getColorClasses(vantagem.color);
            
            return (
              <div 
                key={index} 
                className={`${colorClasses.bg} ${colorClasses.border} border-2 rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex items-start mb-4 sm:mb-6">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 ${colorClasses.icon} rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0`}>
                    <i className={`${vantagem.icon} text-xl sm:text-2xl`}></i>
                  </div>
                  <div>
                    <h3 className={`text-xl sm:text-2xl lg:text-3xl font-bold ${colorClasses.title} mb-2 sm:mb-3`}>
                      {vantagem.title}
                    </h3>
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-4 sm:mb-6 text-base sm:text-lg">
                  {vantagem.description}
                </p>

                {/* Stats para Experiência */}
                {vantagem.stats && (
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    {vantagem.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="text-center bg-white rounded-xl p-3 sm:p-4 border border-blue-200">
                        <h4 className={`text-lg sm:text-2xl lg:text-3xl font-bold ${colorClasses.accent} mb-1`}>{stat.number}</h4>
                        <p className="text-gray-600 text-xs sm:text-sm font-medium">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Features para Suporte */}
                {vantagem.features && (
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {vantagem.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center bg-white rounded-lg p-2 sm:p-3 border border-green-200">
                        <i className="ri-check-line text-green-500 mr-2"></i>
                        <span className="text-gray-700 text-xs sm:text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Benefits para E-book */}
                {vantagem.benefits && (
                  <div className="space-y-2 sm:space-y-3">
                    {vantagem.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center bg-white rounded-lg p-2 sm:p-3 border border-purple-200">
                        <i className="ri-star-line text-purple-500 mr-2 sm:mr-3"></i>
                        <span className="text-gray-700 font-medium text-sm sm:text-base">{benefit}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Guarantees para Segurança */}
                {vantagem.guarantees && (
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {vantagem.guarantees.map((guarantee, guaranteeIndex) => (
                      <div key={guaranteeIndex} className="flex items-center bg-white rounded-lg p-2 sm:p-3 border border-orange-200">
                        <i className="ri-shield-check-line text-orange-500 mr-2"></i>
                        <span className="text-gray-700 text-xs sm:text-sm font-medium">{guarantee}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Destaque E-book */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 sm:p-8 lg:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mr-3 sm:mr-4">
                  <i className="ri-gift-line text-xl sm:text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                    Bônus Exclusivo: E-book Método SuperDigital
                  </h3>
                  <p className="text-purple-100 font-semibold text-sm sm:text-base">GRÁTIS com qualquer compra</p>
                </div>
              </div>
              
              <p className="text-purple-100 leading-relaxed mb-4 sm:mb-6 text-base sm:text-lg">
                Receba gratuitamente nosso guia completo com estratégias avançadas para 
                <strong className="text-white"> maximizar seu crescimento nas redes sociais</strong>. 
                Técnicas exclusivas desenvolvidas em 8 anos de experiência no mercado.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center">
                  <i className="ri-check-line text-green-300 mr-2 sm:mr-3 text-lg sm:text-xl"></i>
                  <span className="text-sm sm:text-base">Estratégias de engajamento</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-check-line text-green-300 mr-2 sm:mr-3 text-lg sm:text-xl"></i>
                  <span className="text-sm sm:text-base">Técnicas de crescimento orgânico</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-check-line text-green-300 mr-2 sm:mr-3 text-lg sm:text-xl"></i>
                  <span className="text-sm sm:text-base">Dicas de algoritmo</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-check-line text-green-300 mr-2 sm:mr-3 text-lg sm:text-xl"></i>
                  <span className="text-sm sm:text-base">Cases de sucesso reais</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/20">
                <img 
                  src="https://readdy.ai/api/search-image?query=Modern%20digital%20marketing%20ebook%20cover%20design%2C%20purple%20and%20blue%20gradient%20background%2C%20social%20media%20icons%20Instagram%20TikTok%20YouTube%2C%20smartphone%20with%20growth%20charts%2C%20professional%20business%20book%20cover%2C%20clean%20minimalist%20design%2C%20SuperDigital%20branding%20elements%2C%20digital%20marketing%20strategies%20visualization&width=300&height=400&seq=ebook-cover&orientation=portrait"
                  alt="E-book Método SuperDigital"
                  className="w-36 h-48 sm:w-48 sm:h-64 mx-auto rounded-xl shadow-2xl mb-4 sm:mb-6 object-cover"
                />
                <div className="text-center">
                  <h4 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">Método SuperDigitalGram</h4>
                  <p className="text-purple-200 mb-3 sm:mb-4 text-sm sm:text-base">Decifrando as Redes Sociais</p>
                  <div className="inline-flex items-center bg-green-500 rounded-full px-3 sm:px-4 py-1 sm:py-2">
                    <i className="ri-gift-line mr-1 sm:mr-2"></i>
                    <span className="font-bold text-sm sm:text-base">GRÁTIS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-2 border-blue-200 max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Pronto para ter acesso a todas essas <span className="text-blue-600">vantagens exclusivas</span>?
            </h3>
            <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg">
              Junte-se aos mais de 50 mil clientes que já transformaram suas redes sociais com a SuperDigitalGram
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <a 
                href="https://wa.me/557591413321?text=Olá! Quero conhecer os pacotes e ter acesso às vantagens exclusivas da SuperDigitalGram!"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap transform hover:scale-105 active:scale-95 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg"
              >
                <i className="ri-whatsapp-line mr-2"></i>
                Falar no WhatsApp
              </a>
              <a 
                href="#pacotes"
                className="inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap transform hover:scale-105 active:scale-95 bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg"
              >
                <i className="ri-eye-line mr-2"></i>
                Ver Pacotes
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

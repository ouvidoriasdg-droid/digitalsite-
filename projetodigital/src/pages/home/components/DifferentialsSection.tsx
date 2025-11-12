
export default function DifferentialsSection() {
  const differentials = [
    {
      icon: 'ri-user-star-line',
      title: 'Seguidores de Qualidade',
      description: 'Perfis reais e engajados que realmente interagem com seu conteúdo, garantindo crescimento orgânico e duradouro.'
    },
    {
      icon: 'ri-rocket-line',
      title: 'Crescimento Rápido',
      description: 'Resultados imediatos em até 24 horas. Veja sua conta crescer rapidamente com nossa tecnologia avançada.'
    },
    {
      icon: 'ri-heart-pulse-line',
      title: 'Engajamento Real',
      description: 'Mais curtidas, comentários e compartilhamentos genuínos que aumentam o alcance do seu conteúdo.'
    },
    {
      icon: 'ri-eye-line',
      title: 'Visualizações Instantâneas',
      description: 'Turbine seu conteúdo rapidamente com visualizações que impulsionam o algoritmo das redes sociais.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Segurança Total',
      description: 'Métodos 100% seguros que não violam os termos de uso das plataformas. Sua conta está protegida.'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: 'Suporte 24/7',
      description: 'Equipe especializada disponível 24 horas por dia, 7 dias por semana para te ajudar quando precisar.'
    }
  ];

  return (
    <section id="diferenciais" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Descubra por que somos a escolha <span className="text-blue-600">#1</span> em crescimento de redes sociais
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
            Nossa experiência de 8 anos no mercado digital nos permite oferecer os melhores resultados 
            com total segurança e garantia de satisfação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {differentials.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <i className={`${item.icon} text-xl sm:text-2xl text-blue-600`}></i>
              </div>
              
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">
                {item.title}
              </h3>
              
              <p className="text-gray-600 text-center leading-relaxed text-sm sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              <div className="text-center">
                <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">+50k</h4>
                <p className="text-gray-600 text-sm sm:text-base">Projetos Realizados</p>
              </div>
              <div className="text-center">
                <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">+10M</h4>
                <p className="text-gray-600 text-sm sm:text-base">Seguidores Entregues</p>
              </div>
              <div className="text-center">
                <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">98%</h4>
                <p className="text-gray-600 text-sm sm:text-base">Satisfação</p>
              </div>
              <div className="text-center">
                <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">8</h4>
                <p className="text-gray-600 text-sm sm:text-base">Anos de Experiência</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

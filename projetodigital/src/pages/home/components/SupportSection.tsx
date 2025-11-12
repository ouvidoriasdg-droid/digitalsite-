
const SupportSection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-sky-600 rounded-2xl p-6 sm:p-8 lg:p-12 mb-12 sm:mb-16 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                Suporte 24 Horas por Dia, 7 Dias por Semana
              </h3>
              <p className="text-blue-100 leading-relaxed mb-6 text-base sm:text-lg">
                Nossa equipe de especialistas está sempre disponível para atender você. Tire suas dúvidas, acompanhe seus pedidos e receba suporte técnico profissional a qualquer hora do dia ou da noite.
                <strong> Experiência de 8 anos a seu serviço</strong>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center">
                  <i className="ri-time-line text-blue-200 mr-3 text-lg sm:text-xl"></i>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Disponível 24/7</h4>
                    <p className="text-blue-200 text-xs sm:text-sm">Atendimento ininterrupto</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <i className="ri-user-star-line text-blue-200 mr-3 text-lg sm:text-xl"></i>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">Suporte Especializado</h4>
                    <p className="text-blue-200 text-xs sm:text-sm">Equipe treinada e certificada</p>
                  </div>
                </div>
                <div className="flex items-center md:col-span-2">
                  <i className="ri-shield-check-line text-blue-200 mr-3 text-lg sm:text-xl"></i>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">100% Garantido</h4>
                    <p className="text-blue-200 text-xs sm:text-sm">Satisfação ou dinheiro de volta</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                alt="Suporte 24/7 SuperDigitalGram"
                className="rounded-xl shadow-lg w-full object-cover"
                src="https://readdy.ai/api/search-image?query=Professional%20customer%20support%20team%20working%2024%2F7%20in%20modern%20call%20center%2C%20diverse%20specialists%20with%20headsets%20helping%20customers%2C%20multiple%20monitors%20showing%20social%20media%20analytics%2C%20blue%20lighting%2C%20night%20and%20day%20shift%20workers%2C%20excellent%20customer%20service%20environment%2C%20professional%20business%20atmosphere&width=500&height=400&seq=support-24-7&orientation=landscape"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;

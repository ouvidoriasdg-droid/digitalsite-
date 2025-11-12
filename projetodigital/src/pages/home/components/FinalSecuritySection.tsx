
export default function FinalSecuritySection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
              100% Seguro & Garantido
            </span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
            Sua segurança e satisfação são nossas prioridades. Trabalhamos com os mais altos 
            padrões de segurança e oferecemos garantia total em todos os nossos serviços.
          </p>
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shield-check-fill text-green-600 text-xl sm:text-2xl"></i>
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2">SSL Certificado</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Conexão 100% segura e criptografada</p>
            <div className="mt-4 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full inline-block">
              VERIFICADO
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shield-star-fill text-blue-600 text-xl sm:text-2xl"></i>
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2">Site Blindado</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Proteção avançada contra ataques</p>
            <div className="mt-4 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full inline-block">
              ATIVO
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-bank-card-fill text-purple-600 text-xl sm:text-2xl"></i>
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2">Pagamento Seguro</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Transações protegidas e confiáveis</p>
            <div className="mt-4 px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full inline-block">
              PROTEGIDO
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-file-shield-fill text-orange-600 text-xl sm:text-2xl"></i>
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2">LGPD Compliance</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Seus dados totalmente protegidos</p>
            <div className="mt-4 px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full inline-block">
              CONFORME
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 mb-12 sm:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Formas de Pagamento Aceitas</h3>
            <p className="text-gray-600 text-sm sm:text-base">Pague com segurança através dos métodos mais confiáveis do mercado</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 items-center justify-items-center">
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 w-full h-12 sm:h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=Visa%20credit%20card%20logo%20official%20brand%20identity%20blue%20and%20white%20colors%20clean%20background&width=120&height=60&seq=visa-logo&orientation=landscape"
                alt="Visa"
                className="h-6 sm:h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 w-full h-12 sm:h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=Mastercard%20logo%20official%20brand%20identity%20red%20and%20yellow%20circles%20clean%20background&width=120&height=60&seq=mastercard-logo&orientation=landscape"
                alt="Mastercard"
                className="h-6 sm:h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 w-full h-12 sm:h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/0e4adba4994a8010ef09a74c5c09f07c.png"
                alt="PIX"
                className="h-6 sm:h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 w-full h-12 sm:h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <div className="text-center">
                <i className="ri-file-text-fill text-blue-600 text-lg sm:text-2xl mb-1"></i>
                <div className="text-xs font-semibold text-gray-700">BOLETO</div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 w-full h-12 sm:h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=PayPal%20logo%20official%20brand%20identity%20blue%20colors%20clean%20background&width=120&height=60&seq=paypal-logo&orientation=landscape"
                alt="PayPal"
                className="h-6 sm:h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-3 sm:p-4 w-full h-12 sm:h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=Mercado%20Pago%20logo%20official%20brand%20identity%20blue%20colors%20clean%20background&width=120&height=60&seq=mercadopago-logo&orientation=landscape"
                alt="Mercado Pago"
                className="h-6 sm:h-8 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Security Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div className="relative">
            <img 
              src="https://readdy.ai/api/search-image?query=Professional%20cybersecurity%20specialist%20working%20on%20multiple%20monitors%20displaying%20security%20dashboards%2C%20digital%20protection%20systems%2C%20SSL%20certificates%2C%20encrypted%20data%20flows%2C%20modern%20security%20operations%20center%20with%20blue%20and%20green%20lighting%2C%20high-tech%20security%20infrastructure%2C%20professional%20business%20environment&width=600&height=400&seq=security-specialist&orientation=landscape"
              alt="Segurança Digital Avançada"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
            
            {/* Floating Security Badge */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-2xl p-4 sm:p-6 shadow-xl border border-gray-100">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <i className="ri-shield-check-fill text-green-600 text-base sm:text-xl"></i>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900">100% Seguro</div>
                  <div className="text-xs text-gray-600">Certificado SSL</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                Máxima Segurança em Todos os Processos
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8">
                Utilizamos as mais avançadas tecnologias de segurança para proteger seus dados 
                e garantir transações 100% seguras.
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-lock-fill text-blue-600 text-lg sm:text-xl"></i>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 mb-2">Criptografia de Ponta</h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Todos os dados são protegidos com criptografia AES-256, o mesmo padrão usado por bancos.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-shield-star-fill text-green-600 text-lg sm:text-xl"></i>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 mb-2">Monitoramento 24/7</h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Nossa equipe de segurança monitora constantemente todas as transações e atividades.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-file-shield-fill text-purple-600 text-lg sm:text-xl"></i>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 mb-2">Compliance Total</h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Seguimos rigorosamente todas as normas LGPD e padrões internacionais de segurança.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-customer-service-2-fill text-orange-600 text-lg sm:text-xl"></i>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 mb-2">Suporte Especializado</h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Equipe técnica disponível 24/7 para resolver qualquer questão de segurança.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee Section */}
        <div className="bg-gradient-to-r from-blue-600 to-sky-600 rounded-3xl p-8 sm:p-12 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-award-fill text-white text-2xl sm:text-3xl"></i>
            </div>
            
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
              Garantia de Satisfação 100%
            </h3>
            
            <p className="text-lg sm:text-xl lg:text-2xl mb-6 sm:mb-8 opacity-90">
              Se você não ficar completamente satisfeito com nossos serviços, devolvemos 100% do seu dinheiro. 
              Sem perguntas, sem complicações. Essa é nossa garantia de qualidade.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">30 Dias</div>
                <div className="opacity-90 text-sm sm:text-base">Garantia Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">100%</div>
                <div className="opacity-90 text-sm sm:text-base">Dinheiro de Volta</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">24h</div>
                <div className="opacity-90 text-sm sm:text-base">Suporte Rápido</div>
              </div>
            </div>
            
            <a
              href="#pacotes"
              className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base whitespace-nowrap cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                const packagesSection = document.getElementById('pacotes');
                if (packagesSection) {
                  packagesSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <i className="ri-shield-check-fill mr-2 sm:mr-3 text-lg sm:text-xl"></i>
              Comprar com Segurança Total
            </a>
          </div>
        </div>

        {/* Logo Section with Background */}
        <div className="mt-16 sm:mt-20 text-center">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
            <div className="text-center mb-8 sm:mb-12">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e57648a53b36d23bd4c876b348547bc2.png"
                alt="SuperDigitalGram Logo"
                className="w-24 h-24 sm:w-32 sm:h-32 mx-auto drop-shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer"
              />
            </div>
            
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Sua Segurança é Nossa <span className="text-blue-600">Prioridade</span>
            </h3>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-6 sm:mb-8">
              A <strong>SuperDigitalGram</strong> trabalha há 8 anos com os mais rigorosos padrões de segurança 
              e qualidade. Sua confiança é nosso maior patrimônio, por isso investimos constantemente em 
              tecnologia e processos que garantem a máxima proteção dos seus dados e investimento.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-shield-check-line text-blue-600 text-xl sm:text-2xl"></i>
                </div>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2">Proteção Total</h4>
                <p className="text-gray-600 text-sm sm:text-base">Seus dados e pagamentos 100% protegidos</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-award-line text-green-600 text-xl sm:text-2xl"></i>
                </div>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2">Qualidade Garantida</h4>
                <p className="text-gray-600 text-sm sm:text-base">8 anos de experiência e excelência</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-customer-service-2-line text-purple-600 text-xl sm:text-2xl"></i>
                </div>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2">Suporte Dedicado</h4>
                <p className="text-gray-600 text-sm sm:text-base">Atendimento especializado 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

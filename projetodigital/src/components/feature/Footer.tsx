import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    try {
      // Simular envio
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitMessage('✅ Inscrição realizada com sucesso!');
      setEmail('');
    } catch (error) {
      setSubmitMessage('❌ Erro ao inscrever. Tente novamente.');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(''), 3000);
    }
  };

  return (
    <footer className="relative bg-white text-gray-800 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 neural-pattern opacity-5"></div>
      
      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-blue-50 to-sky-50 border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 text-gray-800">
                📧 Receba Dicas Exclusivas de Crescimento
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
                Estratégias secretas, ofertas especiais e conteúdo VIP direto no seu email!
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor email..."
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-white border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 text-sm sm:text-base"
                  required
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-sky-500 hover:from-blue-600 hover:to-sky-600 text-white rounded-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 whitespace-nowrap text-sm sm:text-base"
                >
                  {isSubmitting ? '📤 Enviando...' : '🚀 Quero Receber!'}
                </button>
              </form>
              
              {submitMessage && (
                <p className="mt-3 sm:mt-4 text-sm sm:text-base font-medium text-gray-700">{submitMessage}</p>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo e Descrição */}
            <div className="md:col-span-1">
              <div className="flex items-center mb-4">
                <img 
                  src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e57648a53b36d23bd4c876b348547bc2.png"
                  alt="SuperDigitalGram Logo"
                  className="w-48 h-48 hover:scale-105 transition-all duration-300"
                />
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Especialistas em crescimento digital há mais de 8 anos. Transformamos perfis em marcas de sucesso com métodos seguros e resultados garantidos.
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 text-blue-600">
                <i className="ri-links-line mr-2"></i>
                Links Rápidos
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <a href="#servicos" className="group text-xs sm:text-sm text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-arrow-right-s-line mr-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                    Nossos Serviços
                  </a>
                </li>
                <li>
                  <a href="#pacotes" className="group text-xs sm:text-sm text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-arrow-right-s-line mr-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                    Pacotes e Preços
                  </a>
                </li>
                <li>
                  <a href="#depoimentos" className="group text-xs sm:text-sm text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-arrow-right-s-line mr-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                    Depoimentos
                  </a>
                </li>
                <li>
                  <a href="#faq" className="group text-xs sm:text-sm text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-arrow-right-s-line mr-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                    Perguntas Frequentes
                  </a>
                </li>
                <li>
                  <a href="#contato" className="group text-xs sm:text-sm text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-arrow-right-s-line mr-2 group-hover:translate-x-1 transition-transform duration-300"></i>
                    Fale Conosco
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 text-blue-600">
                <i className="ri-customer-service-2-line mr-2"></i>
                Contato
              </h4>
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 sm:p-4 transition-all duration-300 hover:bg-gray-100">
                  <a
                    href="https://wa.me/5575991413321"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center sm:justify-start space-x-3 text-green-600 hover:text-green-700 transition-colors duration-300"
                  >
                    <div className="w-8 sm:w-10 h-8 sm:h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <i className="ri-whatsapp-fill text-base sm:text-lg text-green-600"></i>
                    </div>
                    <div className="text-left">
                      <div className="text-xs sm:text-sm font-medium">WhatsApp</div>
                      <div className="text-xs text-gray-500">(75) 99141-3321</div>
                    </div>
                  </a>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 sm:p-4 transition-all duration-300 hover:bg-gray-100">
                  <a
                    href="mailto:superdigitalgram@gmail.com"
                    className="flex items-center justify-center sm:justify-start space-x-3 text-blue-600 hover:text-blue-700 transition-colors duration-300"
                  >
                    <div className="w-8 sm:w-10 h-8 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <i className="ri-mail-fill text-base sm:text-lg text-blue-600"></i>
                    </div>
                    <div className="text-left">
                      <div className="text-xs sm:text-sm font-medium">Email</div>
                      <div className="text-xs text-gray-500">superdigitalgram@gmail.com</div>
                    </div>
                  </a>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 sm:p-4">
                  <div className="flex items-center justify-center sm:justify-start space-x-3 text-gray-600">
                    <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <i className="ri-time-fill text-base sm:text-lg text-gray-600"></i>
                    </div>
                    <div className="text-left">
                      <div className="text-xs sm:text-sm font-medium">Atendimento</div>
                      <div className="text-xs text-gray-500">24 horas por dia</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 text-blue-600">
                <i className="ri-shield-check-line mr-2"></i>
                Status do Sistema
              </h4>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-xl p-3 sm:p-4">
                  <div className="flex items-center justify-center sm:justify-start space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs sm:text-sm text-green-700 font-medium">Sistema Online</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1 text-center sm:text-left">Todos os serviços funcionando</div>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <a href="/termos" className="group text-xs sm:text-sm text-gray-500 hover:text-blue-600 transition-colors duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-file-text-line mr-2 group-hover:scale-110 transition-transform duration-300"></i>
                    Termos de Uso
                  </a>
                  <a href="/privacidade" className="group text-xs sm:text-sm text-gray-500 hover:text-blue-600 transition-colors duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-shield-user-line mr-2 group-hover:scale-110 transition-transform duration-300"></i>
                    Política de Privacidade
                  </a>
                  <a href="/cookies" className="group text-xs sm:text-sm text-gray-500 hover:text-blue-600 transition-colors duration-300 flex items-center justify-center sm:justify-start">
                    <i className="ri-cookie-line mr-2 group-hover:scale-110 transition-transform duration-300"></i>
                    Política de Cookies
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
              <div className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
                © 2025 SuperDigitalGram. Todos os direitos reservados.
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

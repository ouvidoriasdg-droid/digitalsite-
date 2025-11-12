import Button from '../../../components/base/Button';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="container mx-auto px-4">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Junte-se aos Nossos Clientes Satisfeitos!
          </h2>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Mais de <span className="font-bold">10.000 pessoas</span> já transformaram suas redes sociais conosco. 
            Não perca tempo, comece seu crescimento digital hoje mesmo!
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">+50k</h3>
              <p className="opacity-90">Projetos Entregues</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">+10M</h3>
              <p className="opacity-90">Seguidores Gerados</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">98%</h3>
              <p className="opacity-90">Taxa de Satisfação</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">24h</h3>
              <p className="opacity-90">Entrega Garantida</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => {
                const element = document.getElementById('pacotes');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              variant="primary"
              size="lg"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:opacity-90 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              <i className="ri-rocket-line mr-2"></i>
              Ver Pacotes
            </Button>
            <Button
              href="https://wa.me/5575991413321?text=Olá! Vi os pacotes no site e gostaria de fazer um pedido ou tirar algumas dúvidas. Podem me atender?"
              variant="outline"
              size="lg"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-sky-600 font-bold rounded-xl transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              Falar no WhatsApp
            </Button>
          </div>

          <div className="mt-8 text-sm opacity-75">
            <p>✓ Sem compromisso • ✓ Resultados garantidos • ✓ Suporte 24/7</p>
          </div>
        </div>
      </div>
    </section>
  );
}

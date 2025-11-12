
import { useState, useEffect } from 'react';

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: 'Marina Silva',
      platform: 'Instagram',
      image: 'https://readdy.ai/api/search-image?query=Real%20young%20Brazilian%20woman%20taking%20selfie%2C%20casual%20clothing%2C%20natural%20smile%2C%20authentic%20photo%20style%2C%20real%20person%20not%20professional%20model%2C%20genuine%20expression%2C%20everyday%20setting%2C%20mobile%20phone%20selfie%20quality&width=150&height=150&seq=real-testimonial-1&orientation=squarish',
      text: 'Incrível! Meu Instagram cresceu 5K seguidores em menos de 24h. Qualidade excepcional e suporte fantástico! Recomendo para todos que querem crescer de verdade.',
      rating: 5
    },
    {
      name: 'Carlos Santos',
      platform: 'TikTok',
      image: 'https://readdy.ai/api/search-image?query=Real%20young%20Brazilian%20man%20smiling%20naturally%2C%20casual%20t-shirt%2C%20authentic%20photo%20style%2C%20real%20person%20not%20professional%20model%2C%20genuine%20happy%20expression%2C%20home%20environment%2C%20natural%20lighting%20selfie&width=150&height=150&seq=real-testimonial-2&orientation=squarish',
      text: 'SuperDigitalGram é top! Entrega rápida, seguidores reais e engajamento genuíno. Meu TikTok explodiu em visualizações. Recomendo 100%!',
      rating: 5
    },
    {
      name: 'Ana Costa',
      platform: 'YouTube',
      image: 'https://readdy.ai/api/search-image?query=Real%20Brazilian%20woman%20with%20authentic%20smile%2C%20casual%20outfit%2C%20natural%20photo%20style%2C%20real%20person%20not%20professional%20model%2C%20genuine%20expression%2C%20everyday%20background%2C%20smartphone%20selfie%20quality&width=150&height=150&seq=real-testimonial-3&orientation=squarish',
      text: 'Melhor investimento que fiz! Meu YouTube cresceu absurdamente em inscritos e visualizações. Atendimento nota 10 e resultados incríveis!',
      rating: 5
    },
    {
      name: 'Pedro Oliveira',
      platform: 'Instagram',
      image: 'https://readdy.ai/api/search-image?query=Real%20middle-aged%20Brazilian%20man%20with%20natural%20smile%2C%20casual%20polo%20shirt%2C%20authentic%20photo%20style%2C%20real%20person%20not%20professional%20model%2C%20trustworthy%20expression%2C%20home%20setting%2C%20natural%20selfie&width=150&height=150&seq=real-testimonial-4&orientation=squarish',
      text: 'Resultados surpreendentes! Em 2 dias minha conta do Instagram teve um crescimento que levaria meses para conseguir. Equipe muito profissional.',
      rating: 5
    },
    {
      name: 'Julia Ferreira',
      platform: 'TikTok',
      image: 'https://readdy.ai/api/search-image?query=Real%20young%20Brazilian%20woman%20with%20genuine%20smile%2C%20casual%20clothing%2C%20authentic%20photo%20style%2C%20real%20person%20not%20professional%20model%2C%20enthusiastic%20expression%2C%20everyday%20environment%2C%20natural%20selfie%20lighting&width=150&height=150&seq=real-testimonial-5&orientation=squarish',
      text: 'Simplesmente fantástico! Meu TikTok ganhou milhares de curtidas e seguidores reais. O suporte é excepcional e os resultados são garantidos.',
      rating: 5
    },
    {
      name: 'Roberto Lima',
      platform: 'X (Twitter)',
      image: 'https://readdy.ai/api/search-image?query=Real%20mature%20Brazilian%20man%20with%20warm%20smile%2C%20casual%20shirt%2C%20authentic%20photo%20style%2C%20real%20person%20not%20professional%20model%2C%20reliable%20expression%2C%20home%20background%2C%20natural%20smartphone%20photo&width=150&height=150&seq=real-testimonial-6&orientation=squarish',
      text: 'Excelente serviço! Meu perfil no X cresceu rapidamente com seguidores de qualidade. Processo transparente e resultados acima das expectativas.',
      rating: 5
    },
    {
      name: "Marina Silva",
      role: "Influenciadora Digital",
      image: "https://readdy.ai/api/search-image?query=young%20brazilian%20woman%20taking%20natural%20selfie%20with%20genuine%20smile%2C%20casual%20clothing%2C%20home%20environment%2C%20natural%20lighting%2C%20authentic%20expression%2C%20real%20person%20not%20model&width=400&height=400&seq=marina001&orientation=squarish",
      rating: 5,
      text: "Incrível! Em 2 meses meu Instagram saiu de 800 para 15.000 seguidores reais. As vendas do meu curso online triplicaram! Super recomendo o trabalho da equipe."
    },
    {
      name: "Carlos Santos",
      role: "Empresário",
      image: "https://readdy.ai/api/search-image?query=young%20brazilian%20man%20with%20genuine%20smile%2C%20casual%20shirt%2C%20natural%20selfie%20lighting%2C%20authentic%20expression%2C%20real%20person%20not%20professional%20model%2C%20home%20background&width=400&height=400&seq=carlos001&orientation=squarish",
      rating: 5,
      text: "Minha empresa estava invisível no digital. Hoje tenho mais de 50.000 seguidores no Instagram e Facebook. O faturamento aumentou 400% em 6 meses!"
    },
    {
      name: "Ana Costa",
      role: "Coach de Vida",
      image: "https://readdy.ai/api/search-image?query=brazilian%20woman%20with%20authentic%20expression%2C%20natural%20smile%2C%20casual%20clothing%2C%20selfie%20style%20photo%2C%20real%20person%20not%20model%2C%20warm%20lighting%2C%20genuine%20look&width=400&height=400&seq=ana001&orientation=squarish",
      rating: 5,
      text: "Estava perdida nas redes sociais. Com a ajuda deles, meu perfil profissional decolou! Hoje tenho uma lista de espera de clientes. Melhor investimento que já fiz!"
    },
    {
      name: "Pedro Oliveira",
      role: "Dono de Restaurante",
      image: "https://readdy.ai/api/search-image?query=middle%20aged%20brazilian%20man%20with%20warm%20smile%2C%20casual%20clothing%2C%20natural%20selfie%20lighting%2C%20authentic%20expression%2C%20real%20person%20not%20model%2C%20friendly%20appearance&width=400&height=400&seq=pedro001&orientation=squarish",
      rating: 5,
      text: "Meu restaurante estava vazio. Depois do trabalho no Instagram e Facebook, sempre temos fila de espera! O delivery aumentou 300%. Muito obrigado!"
    },
    {
      name: "Julia Ferreira",
      role: "Blogueira de Moda",
      image: "https://readdy.ai/api/search-image?query=young%20enthusiastic%20brazilian%20woman%2C%20natural%20selfie%2C%20genuine%20excited%20expression%2C%20casual%20trendy%20clothing%2C%20real%20person%20not%20professional%20model%2C%20natural%20lighting&width=400&height=400&seq=julia001&orientation=squarish",
      rating: 5,
      text: "Sempre sonhei em viver de blog. Hoje tenho 80.000 seguidores e várias parcerias com marcas famosas. Eles transformaram meu sonho em realidade!"
    },
    {
      name: "Roberto Lima",
      role: "Personal Trainer",
      image: "https://readdy.ai/api/search-image?query=mature%20brazilian%20man%20with%20warm%20genuine%20smile%2C%20casual%20sportswear%2C%20natural%20selfie%20lighting%2C%20authentic%20expression%2C%20real%20person%20not%20model%2C%20confident%20look&width=400&height=400&seq=roberto001&orientation=squarish",
      rating: 5,
      text: "Como personal trainer, precisava de mais clientes. Hoje minha agenda está sempre lotada e tenho lista de espera. O Instagram virou minha principal fonte de clientes!"
    },
    {
      name: "Camila Rodrigues",
      role: "Dentista",
      image: "https://readdy.ai/api/search-image?query=professional%20brazilian%20woman%20dentist%20with%20natural%20smile%2C%20casual%20clothing%2C%20authentic%20selfie%2C%20real%20person%20not%20model%2C%20warm%20lighting%2C%20genuine%20expression&width=400&height=400&seq=camila001&orientation=squarish",
      rating: 5,
      text: "Minha clínica odontológica estava com poucos pacientes. Hoje tenho agenda cheia por 3 meses! O Instagram me trouxe mais de 200 pacientes novos em 4 meses."
    },
    {
      name: "Lucas Mendes",
      role: "Vendedor de Carros",
      image: "https://readdy.ai/api/search-image?query=young%20brazilian%20car%20salesman%20with%20confident%20smile%2C%20casual%20business%20clothing%2C%20natural%20selfie%2C%20authentic%20expression%2C%20real%20person%20not%20model%2C%20professional%20yet%20friendly&width=400&height=400&seq=lucas001&orientation=squarish",
      rating: 5,
      text: "Trabalho com vendas de carros e estava difícil. Com o crescimento no Instagram e Facebook, vendo 3x mais carros por mês. Minha comissão triplicou!"
    },
    {
      name: "Fernanda Alves",
      role: "Esteticista",
      image: "https://readdy.ai/api/search-image?query=brazilian%20beauty%20professional%20woman%20with%20natural%20smile%2C%20casual%20clothing%2C%20authentic%20selfie%20lighting%2C%20real%20person%20not%20model%2C%20warm%20genuine%20expression&width=400&height=400&seq=fernanda001&orientation=squarish",
      rating: 5,
      text: "Meu salão de beleza estava vazio. Hoje não consigo atender toda a demanda! Tenho mais de 30.000 seguidores e agenda lotada. Trabalho mudou minha vida!"
    },
    {
      name: "Diego Santos",
      role: "Músico",
      image: "https://readdy.ai/api/search-image?query=young%20brazilian%20musician%20with%20genuine%20smile%2C%20casual%20clothing%2C%20natural%20selfie%20with%20guitar%20in%20background%2C%20authentic%20expression%2C%20real%20person%20not%20model&width=400&height=400&seq=diego001&orientation=squarish",
      rating: 5,
      text: "Como músico independente, era difícil divulgar meu trabalho. Hoje tenho 60.000 seguidores no Instagram e shows toda semana. Minha música chegou onde eu queria!"
    },
    {
      name: "Patrícia Costa",
      role: "Nutricionista",
      image: "https://readdy.ai/api/search-image?query=professional%20brazilian%20nutritionist%20woman%20with%20warm%20smile%2C%20casual%20clothing%2C%20natural%20selfie%20lighting%2C%20authentic%20expression%2C%20real%20person%20not%20model%2C%20friendly%20appearance&width=400&height=400&seq=patricia001&orientation=squarish",
      rating: 5,
      text: "Precisava de mais pacientes para meu consultório. Com o crescimento nas redes sociais, hoje atendo 150 pacientes por mês! Minha renda aumentou 500%."
    },
    {
      name: "Rafael Oliveira",
      role: "Advogado",
      image: "https://readdy.ai/api/search-image?query=professional%20brazilian%20lawyer%20with%20confident%20smile%2C%20casual%20business%20clothing%2C%20natural%20selfie%2C%20authentic%20expression%2C%20real%20person%20not%20model%2C%20trustworthy%20appearance&width=400&height=400&seq=rafael001&orientation=squarish",
      rating: 5,
      text: "Meu escritório de advocacia estava com poucos clientes. Hoje tenho mais casos do que consigo atender! O Instagram me trouxe credibilidade e muitos clientes novos."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="depoimentos" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            O que nossos <span className="text-blue-600">clientes dizem</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-2">
            Mais de 10.000 clientes satisfeitos já transformaram suas redes sociais conosco. 
            Veja alguns depoimentos reais de quem confia no nosso trabalho.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl border-2 border-blue-100">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 bg-white p-6 sm:p-8 md:p-12">
                  <div className="text-center">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4 sm:mb-6 object-cover border-4 border-blue-100"
                    />
                    
                    <div className="flex justify-center mb-3 sm:mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="ri-star-fill text-yellow-400 text-lg sm:text-xl"></i>
                      ))}
                    </div>
                    
                    <blockquote className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 sm:mb-6 italic leading-relaxed px-2">
                      "{testimonial.text}"
                    </blockquote>
                    
                    <div>
                      <h4 className="font-bold text-gray-900 text-base sm:text-lg">{testimonial.name}</h4>
                      <p className="text-blue-600 font-medium text-sm sm:text-base">{testimonial.platform || testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center hover:border-blue-400 transition-colors shadow-lg"
          >
            <i className="ri-arrow-left-line text-blue-600 text-lg sm:text-xl"></i>
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center hover:border-blue-400 transition-colors shadow-lg"
          >
            <i className="ri-arrow-right-line text-blue-600 text-lg sm:text-xl"></i>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-1.5 sm:space-x-2 overflow-x-auto pb-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-colors flex-shrink-0 ${
                  index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

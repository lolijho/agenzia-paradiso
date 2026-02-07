import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    text: 'Gran professionalità. Cortesia e puntualità. Ottima agenzia. Consigliata',
    author: 'Mirco Prete',
  },
  {
    id: 2,
    text: 'Persone Affidabili, molto competenti e attenti ad ogni richiesta',
    author: 'Claudia Carlotti',
  },
  {
    id: 3,
    text: 'Il titolare è persona seria e affidabile',
    author: 'Francesco Andreani',
  },
  {
    id: 4,
    text: 'Bella pagina Consiglio 5 stelle',
    author: 'Maya Aglietti',
  },
  {
    id: 5,
    text: 'Persone fantastiche, professionali, molto disponibili, affidabili. Ottima esperienza',
    author: 'Christa Holzmann',
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 text-center mb-12">
          DICONO DI NOI
        </h2>

        <div className="relative">
          {/* Testimonial Card */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center relative">
            <Quote className="w-10 h-10 text-[#4A90A4] mx-auto mb-6" />
            <p className="text-xl md:text-2xl text-gray-800 italic mb-6">
              "{testimonials[currentIndex].text}"
            </p>
            <p className="text-lg font-semibold text-gray-900">
              {testimonials[currentIndex].author}
            </p>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 bg-[#4A90A4] hover:bg-[#3A7A8C] rounded-full flex items-center justify-center text-white transition-colors"
            aria-label="Testimonianza precedente"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 bg-[#4A90A4] hover:bg-[#3A7A8C] rounded-full flex items-center justify-center text-white transition-colors"
            aria-label="Testimonianza successiva"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-[#4A90A4] w-4'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Vai alla testimonianza ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

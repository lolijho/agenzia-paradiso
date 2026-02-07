const Territory = () => {
  return (
    <section className="relative py-0">
      {/* Background Image */}
      <div className="relative h-[500px] md:h-[600px] lg:h-[700px]">
        <img
          src="https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=1920&h=800&fit=crop"
          alt="Vista di Urbino"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-700 leading-relaxed text-lg">
            Operiamo nel suggestivo territorio del Montefeltro, con particolare dedizione alla città di Urbino. Questa città vanta un patrimonio storico e artistico unico, caratterizzato da monumenti e vie storiche che custodiscono il fascino di un'epoca rinascimentale. Dal cuore pulsante del centro storico di Urbino fino ai tranquilli borghi circostanti, ci impegniamo nella gestione di un'ampia gamma di immobili, che comprende appartamenti, case a schiera, ville, casali, ruderi e proprietà destinate ad uso commerciale.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Territory;

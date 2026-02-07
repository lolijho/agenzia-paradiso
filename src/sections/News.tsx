const News = () => {
  return (
    <section className="py-0">
      <div className="flex flex-col lg:flex-row">
        {/* Image Side */}
        <div className="lg:w-1/2 h-[400px] lg:h-[500px]">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&h=800&fit=crop"
            alt="Impianto fotovoltaico"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Side */}
        <div className="lg:w-1/2 bg-white flex items-center">
          <div className="p-8 md:p-12 lg:p-16">
            <p className="text-[#7CB342] font-semibold text-lg mb-2">NEWS</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              HAI UN
            </h2>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              TERRENO AGRICOLO?
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Cerchiamo terreni in prossimità della rete autostradale e delle aree industriali per realizzare impianti fotovoltaici e venderli ai migliori investitori nel campo delle energie rinnovabili
            </p>
            <p className="text-gray-600 italic mb-8">
              in collaborazione con Kenergia S.r.l
            </p>
            <a
              href="https://agenziaimmobiliareparadiso.com/terreni-acquisto-per-fotovoltaico/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gray-900 hover:bg-gray-800 text-white font-medium px-8 py-3 rounded transition-colors"
            >
              Per saperne di più
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;

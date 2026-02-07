import { Euro, Home } from 'lucide-react';

const services = [
  {
    id: 1,
    icon: 'euro',
    text: 'Valutazione del tuo immobile',
  },
  {
    id: 2,
    icon: 'euro',
    text: 'Acquisto della tua abitazione privata (prima o seconda casa)',
  },
  {
    id: 3,
    icon: 'euro',
    text: 'Acquisto o locazione di ufficio/locale per l\'inizio della tua attività lavorativa',
  },
  {
    id: 4,
    icon: 'home',
    text: 'Vendita o locazione del tuo immobile ad uso abitativo o commerciale',
  },
  {
    id: 5,
    icon: 'home',
    text: 'Acquisto immobile come investimento nel settore delle locazioni per studenti universitari o per lavoratori nel campo universitario o ospedaliero',
  },
];

const About = () => {
  return (
    <section id="servizi" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-8">
            Agenzia immobiliare Paradiso
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            si distingue per l'elevato livello di professionalità e competenza nel settore dell'intermediazione immobiliare e della consulenza. Il nostro impegno primario è quello di guidare i nostri clienti attraverso il complesso processo di vendita o acquisto di un immobile, garantendo affidabilità e serietà in ogni fase dell'operazione. Poniamo la massima attenzione al benessere e alla soddisfazione del cliente, posizionandoli sempre al centro dei nostri obiettivi principali.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg mt-6">
            Oltre all'intermediazione, offriamo servizi di valutazione immobiliare e consulenza strategica, al fine di ottimizzare le transazioni immobiliari e assicurare risultati vantaggiosi nel minor tempo possibile. Siamo impegnati a fornire ai nostri clienti un'esperienza completa e gratificante, basata su una solida esperienza nel settore e su una profonda conoscenza del mercato immobiliare locale.
          </p>
        </div>

        <div className="space-y-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex items-center gap-6 p-4 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#4A90A4] flex items-center justify-center">
                {service.icon === 'euro' ? (
                  <Euro className="w-7 h-7 text-white" />
                ) : (
                  <Home className="w-7 h-7 text-white" />
                )}
              </div>
              <p className="text-gray-800 text-lg">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

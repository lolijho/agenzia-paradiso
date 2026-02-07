import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contatti" className="bg-[#2C3E2D] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-2">AGENZIA PARADISO</h3>
          <p className="text-sm text-gray-300 mb-1">P.IVA 02768690410</p>
          <p className="text-sm text-gray-300 mb-6">REA 287230</p>

          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#7CB342]" />
              <span className="text-sm">Via Cesare Battisti 9 Urbino (PU) 61029</span>
            </div>
            <a href="tel:0722320036" className="flex items-center gap-2 hover:text-[#7CB342] transition-colors">
              <Phone className="w-5 h-5 text-[#7CB342]" />
              <span className="text-sm">0722320036</span>
            </a>
            <a href="tel:3513124212" className="flex items-center gap-2 hover:text-[#7CB342] transition-colors">
              <Phone className="w-5 h-5 text-[#7CB342]" />
              <span className="text-sm">3513124212</span>
            </a>
            <a href="tel:3386776078" className="flex items-center gap-2 hover:text-[#7CB342] transition-colors">
              <Phone className="w-5 h-5 text-[#7CB342]" />
              <span className="text-sm">3386776078</span>
            </a>
            <a href="mailto:agenziaparadisourbino@gmail.com" className="flex items-center gap-2 hover:text-[#7CB342] transition-colors">
              <Mail className="w-5 h-5 text-[#7CB342]" />
              <span className="text-sm">agenziaparadisourbino@gmail.com</span>
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://www.facebook.com/agenziaparadisourbino"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#3B5998] flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/message/TVJEILPW2ELDN1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/agenzia_paradiso/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.youtube.com/channel/UC5QKMcQ0K-qkptz0DX4JD6Q"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#FF0000] flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

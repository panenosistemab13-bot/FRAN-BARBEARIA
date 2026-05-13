import { Scissors, Clock, DollarSign } from 'lucide-react';

const services = [
  { id: 1, name: 'Corte Social', price: '45,00', duration: '30 min', desc: 'Clássico e atemporal' },
  { id: 2, name: 'Degradê Moderno', price: '60,00', duration: '45 min', desc: 'Estilo e precisão' },
  { id: 3, name: 'Barba Tradicional', price: '40,00', duration: '30 min', desc: 'Tradição e cuidado' },
  { id: 4, name: 'Combinação Completa', price: '90,00', duration: '75 min', desc: 'Corte + Barba' },
];

export default function ServicesPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service) => (
        <div key={service.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
          <div className="aspect-video bg-slate-100 rounded-2xl mb-6 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
            <Scissors size={48} strokeWidth={1} />
          </div>
          <h4 className="text-xl font-bold text-slate-900 mb-2">{service.name}</h4>
          <p className="text-sm text-slate-500 mb-6 italic">{service.desc}</p>
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center text-slate-400 space-x-1">
              <Clock size={16} />
              <span className="text-xs font-semibold">{service.duration}</span>
            </div>
            <div className="flex items-center text-blue-600 space-x-1">
              <DollarSign size={16} />
              <span className="text-lg font-black">{service.price}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

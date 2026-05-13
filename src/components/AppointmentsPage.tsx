import { useState } from 'react';

const availableTimes = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

export default function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Simple mock for dates (next 7 days)
  const nextDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  return (
    <div className="space-y-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      
      {/* Calendar Area */}
      <section id="calendar-selector">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Escolha a Data</h3>
        <div className="grid grid-cols-7 gap-3">
          {nextDays.map((date, idx) => {
            const isSelected = date.toDateString() === selectedDate.toDateString();
            return (
              <button
                key={idx}
                onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50 text-blue-700' 
                    : 'border-slate-100 hover:border-blue-200 text-slate-600'
                }`}
              >
                <span className="text-xs uppercase font-medium">{date.toLocaleDateString('pt-BR', { weekday: 'short' })}</span>
                <span className="text-xl font-bold">{date.getDate()}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Time Selection */}
      <section id="time-selector">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Horários Disponíveis ({selectedDate.toLocaleDateString('pt-BR')})</h3>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
          {availableTimes.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`py-3 px-4 rounded-lg text-sm font-semibold transition-all ${
                selectedTime === time
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </section>

      {/* Action */}
      <div id="booking-actions" className="flex justify-end pt-4 border-t border-slate-100">
        <button 
          disabled={!selectedTime}
          className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${
            selectedTime 
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          Confirmar Agendamento
        </button>
      </div>
    </div>
  );
}

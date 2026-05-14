import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, CheckCircle2, ArrowRight, User } from 'lucide-react';
import { EXPERTS } from '../mockData';
import { Button } from '../components/Common';

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const expert = EXPERTS.find(e => e.id === id);
  
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    topic: '',
  });

  if (!expert) return <div>Expert not found</div>;

  const dates = ['18 Mai', '19 Mai', '20 Mai', '21 Mai', '22 Mai'];
  const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

  const handleComplete = () => {
    setStep(3);
    setTimeout(() => navigate('/dashboard'), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 min-h-[80vh]">
      <div className="flex items-center justify-between mb-16">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-primary text-ivory' : 'bg-primary/10 text-primary/40'}`}>
              {s}
            </div>
            <span className={`font-medium ${step >= s ? 'text-primary' : 'text-primary/40'}`}>
              {s === 1 ? 'Planning' : 'Détails'}
            </span>
            {s === 1 && <div className="w-20 h-px bg-primary/10 hidden sm:block" />}
          </div>
        ))}
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 3 ? 'bg-secondary text-white' : 'bg-primary/10 text-primary/40'}`}>
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <span className={`font-medium ${step === 3 ? 'text-secondary' : 'text-primary/40'}`}>Succès</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-12"
          >
             <div className="flex items-center gap-6 glass-card p-6 rounded-2xl">
              <img src={expert.avatar} className="w-20 h-20 rounded-xl object-cover" alt="" />
              <div>
                <h2 className="serif-title text-2xl text-primary">{expert.name}</h2>
                <p className="text-secondary font-medium">{expert.role} at {expert.company}</p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5" /> Choisir une Date
                </h3>
                <div className="flex flex-wrap gap-3">
                  {dates.map(d => (
                    <button
                      key={d}
                      onClick={() => setBookingData({ ...bookingData, date: d })}
                      className={`px-6 py-3 rounded-xl border font-bold transition-all ${bookingData.date === d ? 'bg-primary text-ivory border-primary' : 'bg-white border-primary/5 hover:border-secondary'}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" /> Choisir l'Heure
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {times.map(t => (
                    <button
                      key={t}
                      onClick={() => setBookingData({ ...bookingData, time: t })}
                      className={`px-4 py-3 rounded-xl border font-bold transition-all ${bookingData.time === t ? 'bg-primary text-ivory border-primary' : 'bg-white border-primary/5 hover:border-secondary'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-8">
              <Button 
                disabled={!bookingData.date || !bookingData.time}
                onClick={() => setStep(2)}
                className={(!bookingData.date || !bookingData.time) ? 'opacity-50 grayscale' : ''}
              >
                Continuer <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <h3 className="serif-title text-3xl text-primary text-center">Finalisez votre session</h3>
              <p className="text-primary/60 text-center">Dites à {expert.name.split(' ')[0]} ce que vous aimeriez aborder.</p>
            </div>

            <div className="space-y-6 bg-white p-8 rounded-3xl border border-primary/5 shadow-sm">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-primary/40 leading-none">Domaine Focus</label>
                <select 
                  className="w-full bg-cream/30 border border-primary/10 rounded-xl p-4 focus:outline-none focus:border-secondary/40 font-medium text-primary"
                  onChange={(e) => setBookingData({ ...bookingData, topic: e.target.value })}
                >
                  <option value="">Choisir un sujet</option>
                  {expert.specialty.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-primary/40 leading-none">Notes Complémentaires</label>
                <textarea 
                  rows={4}
                  placeholder="Y a-t-il un point spécifique que vous souhaitez préparer ?"
                  className="w-full bg-cream/30 border border-primary/10 rounded-xl p-4 focus:outline-none focus:border-secondary/40 font-medium text-primary"
                />
              </div>
            </div>

            <div className="flex justify-between items-center bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <div className="flex items-center gap-4">
                <Calendar className="w-5 h-5 text-secondary" />
                <span className="font-bold text-primary">{bookingData.date} à {bookingData.time}</span>
              </div>
              <div className="text-2xl font-serif font-bold text-primary">{expert.price} DA</div>
            </div>

            <div className="flex justify-between pt-8">
              <Button variant="ghost" onClick={() => setStep(1)}>Retour</Button>
              <Button onClick={handleComplete}>Confirmer la Réservation</Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 space-y-10"
          >
            <div className="w-24 h-24 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div className="space-y-4">
              <h2 className="serif-title text-5xl text-primary">Succès !</h2>
              <p className="text-xl text-primary/60 max-w-md mx-auto leading-relaxed">
                Votre session avec {expert.name} est confirmée. Nous vous avons envoyé une invitation par email.
              </p>
            </div>
            <p className="text-secondary font-bold uppercase tracking-widest text-sm animate-pulse">Redirection vers le tableau de bord...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

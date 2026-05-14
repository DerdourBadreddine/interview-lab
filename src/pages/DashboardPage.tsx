import { motion } from 'motion/react';
import { Calendar, Clock, ChevronRight, Layout, TrendingUp, Award, Clock3, Star } from 'lucide-react';
import { UPCOMING_SESSIONS } from '../mockData';
import { Button } from '../components/Common';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();

  const StatCard = ({ icon: Icon, title, value, increment, color }: any) => (
    <div className="glass-card p-10 rounded-[2rem] bg-white space-y-8 border-primary/5">
      <div className="flex items-center justify-between">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
          <Icon className="w-7 h-7" />
        </div>
        <div className="text-secondary font-black text-[10px] uppercase tracking-[0.2em] bg-secondary/10 px-3 py-1 rounded-full">+{increment}</div>
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/30 mb-2">{title}</p>
        <p className="text-5xl font-serif font-bold text-primary">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 border-b border-primary/10 pb-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
            <Layout className="w-4 h-4 text-secondary" /> Portail Étudiant
          </div>
          <h1 className="serif-title text-6xl text-primary">Tableau de Bord</h1>
          <p className="text-primary/60 text-lg font-light italic">Préparez-vous à conquérir le marché de l'emploi algérien.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline">Paramètres</Button>
          <Button onClick={() => navigate('/experts')}>Trouver un Expert</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard icon={Award} title="Sessions" value="12" increment="2" color="bg-primary/10 text-primary" />
        <StatCard icon={Star} title="Expert Rating" value="4.8" increment="0.1" color="bg-accent/10 text-accent" />
        <StatCard icon={TrendingUp} title="Score Moyen" value="82" increment="5" color="bg-secondary/10 text-secondary" />
        <StatCard icon={Clock3} title="Heures Prép" value="24" increment="4" color="bg-primary/5 text-primary/60" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Upcoming Sessions */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between border-b border-primary/5 pb-4">
            <h3 className="serif-title text-2xl text-primary flex items-center gap-3">
              <Calendar className="w-6 h-6 text-secondary" /> À venir
            </h3>
            <button className="text-sm font-bold text-secondary uppercase tracking-widest hover:text-primary transition-colors">Voir tout</button>
          </div>
          
          <div className="space-y-4">
            {UPCOMING_SESSIONS.map(session => (
              <motion.div 
                whileHover={{ scale: 1.01 }}
                key={session.id} 
                className="glass-card p-6 rounded-3xl flex flex-wrap items-center justify-between gap-6 hover:shadow-lg transition-all border border-primary/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-cream rounded-2xl flex items-center justify-center font-bold text-primary border border-primary/5">
                    {session.date.split(' ')[0]}
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-primary">{session.topic}</h4>
                    <p className="text-primary/60 text-sm">avec <span className="font-bold text-secondary">{session.expertName}</span></p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="hidden sm:flex items-center gap-6">
                    <div className="flex items-center gap-2 text-primary/40 text-sm font-bold">
                      <Clock className="w-4 h-4" /> {session.time}
                    </div>
                    <div className="bg-primary/5 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-primary/60">
                      {session.format}
                    </div>
                  </div>
                  <Button onClick={() => navigate(`/session/${session.id}`)} variant="primary" className="px-6 py-2 text-sm">
                    Rejoindre le Lab
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress & Quick Actions */}
        <div className="space-y-12">
          <div className="bg-primary text-ivory p-10 rounded-[2.5rem] space-y-8">
            <h3 className="serif-title text-2xl">Pratique Quotidienne</h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-ivory/60">
                  <span>Confiance</span>
                  <span>75%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} className="h-full bg-accent" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-ivory/60">
                  <span>Logique Flow</span>
                  <span>62%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '62%' }} className="h-full bg-secondary" />
                </div>
              </div>
            </div>
            <Button className="w-full bg-ivory text-primary hover:bg-white">Simulation Rapide</Button>
          </div>

          <div className="glass-card p-10 rounded-[2.5rem] space-y-6 bg-white border border-primary/5">
             <h3 className="serif-title text-2xl text-primary">Experts Enregistrés</h3>
             <div className="flex -space-x-4">
               {[1,2,3,4].map(idx => (
                 <div key={idx} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-cream">
                   <img src={`https://i.pravatar.cc/150?u=${idx}`} alt="" className="w-full h-full object-cover" />
                 </div>
               ))}
               <div className="w-12 h-12 rounded-full border-4 border-white bg-secondary flex items-center justify-center text-white font-bold text-xs">
                 +12
               </div>
             </div>
             <p className="text-sm text-primary/60 italic">"Explorez de nouveaux mentors en Design et Ingénierie."</p>
             <Button variant="ghost" className="w-full justify-start p-0">Voir plus <ChevronRight className="w-5 h-5" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}

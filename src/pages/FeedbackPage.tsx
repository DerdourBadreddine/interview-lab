import { motion } from 'motion/react';
import { Target, MessageCircle, BarChart3, TrendingUp, CheckCircle, ArrowRight, UserCheck } from 'lucide-react';
import { RECENT_FEEDBACK } from '../mockData';
import { Button } from '../components/Common';

export default function FeedbackPage() {
  const f = RECENT_FEEDBACK;

  const StatCircle = ({ value, label, color }: { value: number, label: string, color: string }) => (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90">
          <circle cx="48" cy="48" r="44" fill="transparent" stroke="currentColor" strokeWidth="6" className="text-primary/5" />
          <motion.circle 
            cx="48" cy="48" r="44" fill="transparent" stroke="currentColor" strokeWidth="6" 
            className={color}
            initial={{ strokeDasharray: "0 1000" }}
            animate={{ strokeDasharray: `${(value / 100) * 276} 1000` }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </svg>
        <span className="absolute text-2xl font-serif font-black text-primary">{value}%</span>
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-primary/40">{label}</span>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-20">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-primary/5 pb-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            <UserCheck className="w-4 h-4" /> Rapport d'Évaluation
          </div>
          <h1 className="serif-title text-6xl text-primary">Analyse de Performance</h1>
          <p className="text-primary/60 text-lg">Analyse détaillée de votre simulation d'entretien comportemental.</p>
        </div>
        <div className="flex items-center gap-6 glass-card p-6 rounded-3xl">
          <div className="text-right">
            <p className="text-sm text-primary/40 uppercase font-bold tracking-widest">Score Global</p>
            <p className="text-4xl font-serif font-black text-primary">{f.score}/100</p>
          </div>
          <div className="w-px h-12 bg-primary/10" />
          <div className="bg-secondary text-white px-4 py-2 rounded-full text-xs font-bold">Top 5%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Core Stats */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-10 rounded-[2.5rem] bg-white space-y-10 flex flex-col items-center">
            <StatCircle value={f.confidence} label="Confiance" color="text-accent" />
            <p className="text-center text-sm text-primary/60 italic">"Maintenez un contact visuel stable et soyez plus serein."</p>
          </div>
          <div className="glass-card p-10 rounded-[2.5rem] bg-white space-y-10 flex flex-col items-center">
            <StatCircle value={f.communication} label="Communication" color="text-secondary" />
            <p className="text-center text-sm text-primary/60 italic">"Excellente structure de phrase et choix du vocabulaire."</p>
          </div>
          <div className="glass-card p-10 rounded-[2.5rem] bg-white space-y-10 flex flex-col items-center">
            <StatCircle value={f.technical} label="Précision" color="text-primary" />
            <p className="text-center text-sm text-primary/60 italic">"Exemples précis utilisés pour appuyer vos propos."</p>
          </div>
        </div>

        {/* Expert Voice */}
        <div className="bg-primary text-ivory p-10 rounded-[2.5rem] space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-ivory rounded-full flex items-center justify-center text-primary">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="serif-title text-2xl">L'avis de l'Expert</h3>
          </div>
          <p className="text-xl italic leading-relaxed text-ivory/80 font-light">"{f.expertComment}"</p>
          <div className="pt-8 border-t border-white/10">
            <p className="text-sm font-bold uppercase tracking-widest text-white/40 mb-2">Mentor</p>
            <p className="text-lg font-serif">Lina Mansouri</p>
            <p className="text-sm text-secondary font-medium">Ooredoo Algérie • RH</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-10">
          <h3 className="serif-title text-3xl text-primary flex items-center gap-4">
            <TrendingUp className="w-8 h-8 text-secondary" /> Points Forts
          </h3>
          <div className="space-y-4">
            {f.strengths.map((s, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                key={idx} 
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-primary/5 shadow-sm"
              >
                <div className="w-6 h-6 bg-secondary/10 text-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span className="font-medium text-primary leading-tight">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <h3 className="serif-title text-3xl text-primary flex items-center gap-4">
            <Target className="w-8 h-8 text-accent" /> Prochaines Étapes
          </h3>
          <div className="space-y-4">
            {f.nextSteps.map((s, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                key={idx} 
                className="flex items-center gap-4 p-5 rounded-2xl bg-accent/5 border border-accent/20"
              >
                <div className="w-8 h-8 bg-accent text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold">
                  {idx + 1}
                </div>
                <span className="font-bold text-primary leading-tight">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-ivory rounded-[3rem] p-16 text-center space-y-10">
        <h2 className="serif-title text-4xl text-primary">Réussissez votre prochain entretien.</h2>
        <p className="text-primary/60 text-lg max-w-xl mx-auto italic">"Chaque retour d'expert est un pas de plus vers votre futur poste."</p>
        <div className="flex justify-center gap-4">
          <Button onClick={() => window.scrollTo(0, 0)} variant="primary" className="text-lg">Nouvelle Session</Button>
          <Button variant="outline" className="text-lg">Exporter le Rapport</Button>
        </div>
      </section>
    </div>
  );
}

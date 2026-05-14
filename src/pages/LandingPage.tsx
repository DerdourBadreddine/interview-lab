import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageSquare, Target, Trophy } from 'lucide-react';
import { Button } from '../components/Common';
import { FeatureCard } from '../components/Cards';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-48 pb-48 bg-cream">
      {/* Hero Section */}
      <section className="relative pt-32 px-10 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 space-y-12"
          >
            <div className="inline-flex items-center gap-3 bg-secondary/10 text-primary px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              <Target className="w-4 h-4 text-secondary" />
              Intelligence for the Next Generation
            </div>
            
            <h1 className="serif-title text-7xl md:text-9xl text-primary text-balance text-indigo-950">
              Élevez votre <br /> 
              <span className="italic font-normal text-accent">carrière.</span>
            </h1>
            
            <p className="text-2xl text-primary/60 max-w-xl leading-relaxed font-light">
              Préparez vos entretiens avec les meilleurs mentors d'Algérie issus de Yassir, Ooredoo et Sonatrach.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-6">
              <Button onClick={() => navigate('/experts')} className="text-lg px-12 py-5">
                Voir les Experts <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" className="text-lg px-12 py-5">
                La Méthode Lab
              </Button>
            </div>
            
            <div className="flex items-center gap-6 pt-10 border-t border-primary/5">
              <div>
                <div className="text-2xl font-bold text-primary">3,000+</div>
                <div className="text-sm text-primary/40 uppercase tracking-wider font-bold">Étudiants</div>
              </div>
              <div className="w-px h-10 bg-primary/10" />
              <div>
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-primary/40 uppercase tracking-wider font-bold">Mentors</div>
              </div>
              <div className="w-px h-10 bg-primary/10" />
              <div>
                <div className="text-2xl font-bold text-primary">95%</div>
                <div className="text-sm text-primary/40 uppercase tracking-wider font-bold">Réussite</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-premium">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="Product Preview"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/5 blur-[120px] rounded-full" />
            
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 bg-white border border-primary/10 p-6 rounded-2xl shadow-xl flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-accent rounded-sm rotate-45 flex items-center justify-center text-primary shadow-lg shadow-accent/20">
                <Trophy className="w-6 h-6 -rotate-45" />
              </div>
              <div>
                <div className="text-[10px] font-black text-primary/30 uppercase tracking-widest leading-none mb-1">Quality Index</div>
                <div className="text-lg font-serif font-bold text-primary italic">Summa Cum Laude</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-ivory py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="serif-title text-5xl text-primary">The Mediterranean <br /> approach to career intelligence.</h2>
            <p className="text-lg text-primary/60 leading-relaxed italic">
              "Sophistication is not just in the aesthetic, but in the precision of our feedback and the caliber of our mentors."
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={MessageSquare}
              title="Real Experts"
              description="Interact with hiring managers and lead designers from the world's most innovative companies."
              delay={0.1}
            />
            <FeatureCard 
              icon={CheckCircle2}
              title="Actionable Insights"
              description="Receive detailed performance reports with specific improvement areas and tailored next steps."
              delay={0.2}
            />
            <FeatureCard 
              icon={Trophy}
              title="Interview Lab OS"
              description="Our proprietary simulation environment tracks your confidence, body language, and technical precision."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="bg-primary rounded-[3rem] p-16 md:p-24 text-center space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />
          
          <h2 className="serif-title text-4xl md:text-6xl text-ivory max-w-3xl mx-auto">
            Ready to secure your <br /> <span className="italic font-normal">future?</span>
          </h2>
          <p className="text-ivory/60 text-lg max-w-xl mx-auto">
            Join thousands of successful candidates who transformed their interview game at the Lab.
          </p>
          <div className="flex justify-center gap-4 pt-6">
            <Button className="bg-ivory text-primary hover:bg-white text-lg px-10 py-4">
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

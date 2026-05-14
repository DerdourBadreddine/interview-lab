import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Mic, Video, Send, CheckCircle2, ChevronRight, MessageCircle } from 'lucide-react';
import { Button } from '../components/Common';

export default function SimulationPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = [
    "Parlez-moi d'une situation où vous avez dû faire face à un contretemps technique majeur lors d'un projet.",
    "Comment hiérarchisez-vous vos tâches lorsque vous travaillez sur plusieurs dossiers prioritaires ?",
    "Quelle est votre approche pour donner et recevoir des commentaires constructifs ou difficiles ?",
    "Où vous voyez-vous dans 3 ans en termes de progression professionnelle en Algérie ?"
  ];

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12 h-full min-h-[90vh] flex flex-col">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="serif-title text-3xl text-primary">Simulation Lab</h1>
          <p className="text-secondary font-medium tracking-widest text-xs uppercase">Évaluation comportementale par IA</p>
        </div>
        <div className="flex bg-primary/5 p-1 rounded-xl gap-2">
          {questions.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-2 w-12 rounded-full transition-all duration-500 ${idx === currentStep ? 'bg-primary' : idx < currentStep ? 'bg-secondary' : 'bg-primary/10'}`} 
            />
          ))}
        </div>
      </div>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Mirror/Video Section */}
        <div className="relative group rounded-[2rem] overflow-hidden bg-primary shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800&h=1000" 
            className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700" 
            alt="User Preview"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Mic className="w-5 h-5" />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Video className="w-5 h-5" />
              </div>
            </div>
            <div className="bg-secondary text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Évaluation en cours
            </div>
          </div>
        </div>

        {/* Question/Input Section */}
        <div className="flex flex-col gap-8">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex-grow flex flex-col gap-10"
              >
                <div className="bg-white p-10 rounded-[2rem] border border-primary/5 shadow-sm space-y-6 flex-grow">
                  <div className="flex items-center gap-3 text-secondary">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-bold text-xs uppercase tracking-[0.2em]">Recruteur</span>
                  </div>
                  <h2 className="serif-title text-3xl text-primary leading-tight">
                    {questions[currentStep]}
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="relative group">
                    <textarea 
                      placeholder="Rédigez votre réponse ici... (Mode simulation : écrivez votre réponse)"
                      className="w-full bg-white border-2 border-primary/5 rounded-[2rem] p-8 min-h-[250px] focus:outline-none focus:border-secondary/40 transition-all text-primary font-medium text-lg shadow-sm"
                    />
                    <div className="absolute bottom-6 right-6">
                      <Button onClick={handleNext} className="bg-primary hover:bg-secondary">
                        Soumettre <ChevronRight className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-center text-primary/40 text-sm font-medium">Utilisez la méthode 'STAR' pour structurer votre réponse.</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-12 rounded-[2rem] border border-primary/5 shadow-sm text-center space-y-10 flex flex-col items-center justify-center h-full"
              >
                <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-4">
                  <h3 className="serif-title text-4xl text-primary">Session Terminée !</h3>
                  <p className="text-primary/60 text-lg max-w-sm">Votre analyse générée par l'IA est prête. Cliquez ci-dessous pour voir vos résultats.</p>
                </div>
                <Button onClick={() => navigate('/feedback/sess1')} className="px-12">
                  Voir les Résultats <ChevronRight className="w-5 h-5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

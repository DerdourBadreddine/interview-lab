import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '', 
  type = 'button',
  disabled = false
}: ButtonProps) {
  const baseStyles = 'px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-cream hover:bg-opacity-95 hover:shadow-xl shadow-primary/20',
    secondary: 'bg-accent text-primary hover:brightness-110',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-ivory',
    ghost: 'text-primary hover:bg-primary/5'
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-accent rounded-sm rotate-45 flex items-center justify-center shadow-lg shadow-accent/20">
            <span className="text-primary font-bold -rotate-45 font-serif text-lg">L</span>
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-primary">Interview Lab</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-primary/60 font-bold uppercase tracking-widest text-xs">
          <a href="/" className="hover:text-primary transition-colors hover:underline underline-offset-8">Accueil</a>
          <a href="/experts" className="hover:text-primary transition-colors hover:underline underline-offset-8">La Faculté</a>
          <a href="/dashboard" className="hover:text-primary transition-colors hover:underline underline-offset-8">Le Portail</a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:flex">Connexion</Button>
          <Button>Démarrer</Button>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-cream py-24">
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 bg-accent rounded-sm rotate-45 flex items-center justify-center">
              <span className="text-primary font-bold -rotate-45 font-serif text-lg">L</span>
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight">Interview Lab</span>
          </div>
          <p className="text-cream/50 leading-relaxed italic text-lg">
            "L'intelligence de carrière pour la prochaine génération de leaders algériens."
          </p>
        </div>
        
        <div className="space-y-6">
          <h4 className="font-serif text-xl font-bold">Plateforme</h4>
          <ul className="space-y-4 text-ivory/60">
            <li><a href="#" className="hover:text-white transition-colors">Experts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Comment ça marche</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h4 className="font-serif text-xl font-bold">Société</h4>
          <ul className="space-y-4 text-ivory/60">
            <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Carrières</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h4 className="font-serif text-xl font-bold">S'abonner</h4>
          <p className="text-ivory/60">Rejoignez 3,000+ étudiants pour nos conseils.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-white/10 border border-white/20 rounded-full px-4 py-2 flex-1 focus:outline-none focus:border-white/40"
            />
            <Button className="px-4 py-2">OK</Button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 text-center text-ivory/40 text-sm">
        © 2026 Interview Lab Algérie. Tous droits réservés.
      </div>
    </footer>
  );
}

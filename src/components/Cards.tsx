import React from 'react';
import { motion } from 'motion/react';
import { Star, Clock, Video, User, Briefcase } from 'lucide-react';
import { Expert } from '../types';
import { Button } from './Common';

interface ExpertCardProps {
  expert: Expert;
  onBook: (id: string) => void | Promise<void>;
}

export const ExpertCard: React.FC<ExpertCardProps> = ({ expert, onBook }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-[2rem] overflow-hidden group border-primary/5 shadow-sm"
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={expert.avatar} 
          alt={expert.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 text-xs font-black text-primary shadow-lg">
          <Star className="w-3.5 h-3.5 fill-accent text-accent" />
          {expert.rating}
        </div>
      </div>
      
      <div className="p-8 space-y-6">
        <div>
          <h3 className="font-serif text-2xl font-bold text-primary mb-1 tracking-tight">{expert.name}</h3>
          <p className="text-primary/60 font-bold uppercase tracking-[0.15em] text-[10px]">
            {expert.role} at <span className="text-secondary">{expert.company}</span>
          </p>
        </div>
        
        <p className="text-primary/70 text-sm leading-relaxed line-clamp-2 italic font-light">
          "{expert.bio}"
        </p>
        
        <div className="flex flex-wrap gap-2">
          {expert.specialty.slice(0, 2).map(s => (
            <span key={s} className="bg-ivory text-primary/60 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-primary/5">
              {s}
            </span>
          ))}
        </div>
        
        <div className="pt-6 border-t border-primary/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary/30">Tarif Session</span>
            <span className="text-xl font-serif font-bold text-primary">{expert.price} <span className="text-xs font-normal text-primary/40 ml-1">DA / h</span></span>
          </div>
          <Button variant="primary" onClick={() => onBook(expert.id)} className="px-6 py-2.5">
            Réserver
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

interface FeatureCardProps {
  icon: any;
  title: string;
  description: string;
  delay?: number;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      viewport={{ once: true }}
      className="p-10 rounded-[2.5rem] bg-white border border-primary/5 hover:border-accent/40 shadow-sm transition-all duration-500 group"
    >
      <div className="w-16 h-16 bg-cream rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-cream transition-all duration-700">
        <Icon className="w-8 h-8 text-primary group-hover:text-cream" />
      </div>
      <h3 className="font-serif text-3xl font-bold text-primary mb-4 tracking-tight">{title}</h3>
      <p className="text-primary/60 leading-relaxed font-medium">{description}</p>
    </motion.div>
  );
}

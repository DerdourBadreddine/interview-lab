import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { EXPERTS } from '../mockData';
import { ExpertCard } from '../components/Cards';

export default function ExpertsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState('All');

  const filteredExperts = EXPERTS.filter(exp => {
    const matchesSearch = exp.name.toLowerCase().includes(search.toLowerCase()) || 
                          exp.role.toLowerCase().includes(search.toLowerCase()) ||
                          exp.company.toLowerCase().includes(search.toLowerCase());
    const matchesFormat = format === 'All' || exp.format === format;
    return matchesSearch && matchesFormat;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
      <div className="space-y-6">
        <h1 className="serif-title text-5xl text-primary">Découvrez nos Experts</h1>
        <p className="text-secondary font-medium uppercase tracking-widest text-sm">Les meilleurs mentors pour le marché algérien</p>
      </div>
      
      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between glass-card p-4 rounded-2xl">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Rechercher par nom, rôle ou entreprise..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-cream/50 border border-primary/5 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-secondary/40 transition-colors"
          />
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex bg-cream/50 p-1 rounded-xl border border-primary/5">
            {['All', 'Vidéo', 'Audio', 'Chat'].map(f => (
              <button
                key={f}
                onClick={() => setFormat(f === 'All' ? 'All' : f)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${format === f ? 'bg-primary text-ivory shadow-lg' : 'text-primary/60 hover:text-primary'}`}
              >
                {f === 'All' ? 'Tous' : f}
              </button>
            ))}
          </div>
          <button className="p-3 bg-cream/50 border border-primary/5 rounded-xl hover:bg-primary/5 transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-primary" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredExperts.map(expert => (
          <ExpertCard 
            key={expert.id} 
            expert={expert} 
            onBook={(id) => navigate(`/book/${id}`)}
          />
        ))}
        
        {filteredExperts.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="text-4xl">🤌</div>
            <h3 className="serif-title text-2xl text-primary">No experts found</h3>
            <p className="text-primary/60">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}

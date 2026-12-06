import { useState } from 'react';
import {
  PenTool, Palette, CreditCard, BookOpen, Layers, Clapperboard,
  Film, Brush, Package, Lightbulb, Heart, Printer, ArrowUpRight,
} from 'lucide-react';

const SERVICES = [
  { id: '01', title: 'Logo Design',          tagline: 'Build a strong brand identity',  icon: PenTool,      accent: 'orange' },
  { id: '02', title: 'Brand Identity',        tagline: 'Build a memorable brand',        icon: Palette,      accent: 'blue'   },
  { id: '03', title: 'Business Card Design',  tagline: 'Make a lasting impression',      icon: CreditCard,   accent: 'orange' },
  { id: '04', title: 'Brochures & Pamphlets', tagline: 'Inform with impact',             icon: BookOpen,     accent: 'blue'   },
  { id: '05', title: 'Catalog Design',        tagline: 'Showcase your products',         icon: Layers,       accent: 'orange' },
  { id: '06', title: 'Video Editing',         tagline: 'Turn ideas into visuals',        icon: Clapperboard, accent: 'blue'   },
  { id: '07', title: '2D Animation',          tagline: 'Bring ideas to life',            icon: Film,         accent: 'orange' },
  { id: '08', title: 'Illustration',          tagline: 'Visualise your imagination',     icon: Brush,        accent: 'blue'   },
  { id: '09', title: 'Packaging Design',      tagline: 'Design that stands out',         icon: Package,      accent: 'orange' },
  { id: '10', title: 'Product Design',        tagline: 'Innovate with design',           icon: Lightbulb,    accent: 'blue'   },
  { id: '11', title: 'Social Media Content',  tagline: 'Grow your online presence',      icon: Heart,        accent: 'orange' },
  { id: '12', title: 'Print Media',           tagline: 'Design for print',               icon: Printer,      accent: 'blue'   },
];

export default function ServicesGrid({ onSelectService }) {
  const [activeId, setActiveId] = useState('01');
  const activeService = SERVICES.find(s => s.id === activeId);

  return (
    <section id="services" className="relative mt-10">

      {/* Cobalt pill header */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-[#2962FF] text-white px-6 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase flex items-center gap-2 shadow-lg">
        <span>◆</span> MY SERVICES <span>◆</span>
      </div>

      {/* Dark bento container */}
      <div className="bg-[#181B24] border border-[#2962FF]/35 rounded-[28px] pt-9 pb-6 px-4 sm:px-6 shadow-2xl">

        {/* 12-tile grid — 2 cols mobile → 3 tablet → 6 desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SERVICES.map(service => {
            const Icon      = service.icon;
            const isSelected = service.id === activeId;
            const isOrange   = service.accent === 'orange';

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={`group relative text-left rounded-2xl p-3.5 transition-all duration-200 border flex flex-col justify-between min-h-[126px] ${
                  isSelected
                    ? isOrange
                      ? 'bg-[#FF6B1A] text-[#101218] border-[#FF8533] -translate-y-1 shadow-[0_10px_25px_rgba(255,107,26,0.35)]'
                      : 'bg-[#2962FF] text-white border-[#448AFF] -translate-y-1 shadow-[0_10px_25px_rgba(41,98,255,0.35)]'
                    : 'bg-[#1F2330] text-[#F7F5EE] border-white/10 hover:border-[#FF6B1A]/60 hover:-translate-y-0.5'
                }`}
              >
                {/* Number badge + icon */}
                <div className="flex items-center justify-between w-full mb-2">
                  <span className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-black/20 text-current'
                      : isOrange
                      ? 'bg-[#FF6B1A]/15 text-[#FF6B1A]'
                      : 'bg-[#2962FF]/20 text-[#6EA0FF]'
                  }`}>
                    {service.id}
                  </span>
                  <Icon className={`w-4 h-4 ${
                    isSelected ? 'text-current' : isOrange ? 'text-[#FF6B1A]' : 'text-[#448AFF]'
                  }`} />
                </div>

                {/* Title + tagline */}
                <div>
                  <h3 className="text-xs font-extrabold leading-snug tracking-tight">
                    {service.title}
                  </h3>
                  <p className={`text-[10.5px] mt-1 leading-tight ${
                    isSelected ? 'opacity-90 font-medium' : 'text-gray-400'
                  }`}>
                    {service.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active service quick-action bar */}
        {activeService && (
          <div className="mt-4 bg-[#12151C] border border-white/10 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#FF6B1A] text-[#101218]">
                {activeService.id}
              </span>
              <div>
                <span className="text-sm font-bold text-white">{activeService.title}</span>
                <span className="text-xs text-gray-400 ml-2">— {activeService.tagline}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectService?.(activeService.title)}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full bg-[#2962FF] hover:bg-[#448AFF] text-white transition"
            >
              Book {activeService.title} <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

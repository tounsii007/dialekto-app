import { Zap, Sparkles } from 'lucide-react';
import { ALLE_AUSDRUECKE } from '../../data/dialekte';
import { SpotlightCard } from '../../components/ui/SpotlightCard';
import { Feature } from './Feature';
import { Shortcut } from './Shortcut';

export function FeaturesSection() {
  const totalExpressions = ALLE_AUSDRUECKE.length;

  return (
    <section className="grid md:grid-cols-2 gap-5">
      <SpotlightCard color="#a78bfa" className="rounded-3xl border border-app bg-elev p-7">
        <h3 className="font-serif text-2xl font-semibold mb-5 text-app flex items-center gap-2">
          <Zap size={20} className="text-violet-500" />
          Was du hier kannst
        </h3>
        <ul className="space-y-4">
          <Feature
            icon="📖"
            title="Ausdrücke entdecken"
            text={`Browse durch ${totalExpressions} authentische Wörter aus 12 Regionen.`}
          />
          <Feature
            icon="🃏"
            title="Karteikarten"
            text="3D-Flip-Karten mit Bewertung — wie Anki, nur schöner."
          />
          <Feature
            icon="🎯"
            title="Quiz"
            text="Drei Modi: Dialekt→HD, HD→Dialekt, Region erraten."
          />
          <Feature
            icon="🔊"
            title="Aussprache"
            text="Höre dir Ausdrücke per Browser-Sprachsynthese vor."
          />
          <Feature
            icon="🏆"
            title="Achievements & Streak"
            text="Schalte 11 Erfolge frei und halte deinen Lern-Streak."
          />
        </ul>
      </SpotlightCard>

      <SpotlightCard color="#ec4899" className="rounded-3xl border border-app bg-elev p-7">
        <h3 className="font-serif text-2xl font-semibold mb-5 text-app flex items-center gap-2">
          <Sparkles size={20} className="text-pink-500" />
          Power-Shortcuts
        </h3>
        <ul className="space-y-3 text-sm">
          <Shortcut keys={['⌘', 'K']} text="Command Palette öffnen" />
          <Shortcut keys={['/']} text="Suche schnell öffnen" />
          <Shortcut keys={['Esc']} text="Modal schließen" />
          <Shortcut keys={['Space']} text="Karteikarte umdrehen" />
          <Shortcut keys={['1', '2', '3']} text="Karten bewerten / Quiz" />
          <Shortcut keys={['←', '→']} text="Karteikarten-Navigation" />
        </ul>
      </SpotlightCard>
    </section>
  );
}

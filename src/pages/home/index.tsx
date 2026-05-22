import { ALLE_AUSDRUECKE } from '../../data/dialekte';
import { pickSeeded, getDailySeed } from '../../lib/utils';
import { useHomeStats } from './useHomeStats';
import { HeroSection } from './HeroSection';
import { BentoSection } from './BentoSection';
import { DialekteSection } from './DialekteSection';
import { FeaturesSection } from './FeaturesSection';

export function Home() {
  const stats = useHomeStats();
  const daily = pickSeeded(ALLE_AUSDRUECKE, getDailySeed());

  return (
    <div className="space-y-12">
      <HeroSection stats={{ gelernt: stats.gelernt, streak: stats.streak }} />
      <BentoSection
        daily={daily}
        streak={stats.streak}
        unlockedCount={stats.unlockedAchievements}
        totalAchievements={stats.totalAchievements}
        quizAccuracy={stats.quizAccuracy}
        quizCount={stats.quizCount}
        gelernt={stats.gelernt}
        favoritenCount={stats.favoritenCount}
      />
      <DialekteSection />
      <FeaturesSection />
    </div>
  );
}

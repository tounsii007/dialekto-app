import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { getAchievementState, type AchievementInput } from '../lib/achievements';
import { cn } from '../lib/utils';

interface Props {
  input: AchievementInput;
}

export function AchievementsGrid({ input }: Props) {
  const list = getAchievementState(input);

  return (
    <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((a, i) => {
        const Icon = a.icon;
        const progress = Math.round(a.progress * 100);
        return (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
            className={cn(
              'relative rounded-2xl border p-4 overflow-hidden',
              a.unlocked ? 'border-app bg-elev' : 'border-app bg-soft opacity-80',
            )}
          >
            {/* Gradient overlay */}
            <div
              className={cn(
                'absolute inset-0 transition-opacity',
                a.unlocked ? 'opacity-[0.08]' : 'opacity-0',
              )}
              style={{ background: `linear-gradient(135deg, ${a.gradient[0]}, ${a.gradient[1]})` }}
            />

            <div className="relative">
              <div className="flex items-start gap-3 mb-3">
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 18,
                    delay: i * 0.05 + 0.1,
                  }}
                  className={cn(
                    'w-10 h-10 rounded-xl grid place-items-center shrink-0',
                    a.unlocked ? 'text-white shadow-md' : 'bg-soft text-muted',
                  )}
                  style={
                    a.unlocked
                      ? {
                          background: `linear-gradient(135deg, ${a.gradient[0]}, ${a.gradient[1]})`,
                        }
                      : undefined
                  }
                >
                  {a.unlocked ? <Icon size={18} strokeWidth={2.4} /> : <Lock size={16} />}
                </motion.div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-app leading-tight">{a.title}</div>
                  <div className="text-[11px] text-muted mt-0.5">{a.desc}</div>
                </div>
              </div>

              {!a.unlocked && a.progress > 0 && (
                <div className="mt-2">
                  <div className="h-1.5 rounded-full bg-soft overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${a.gradient[0]}, ${a.gradient[1]})`,
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.04 }}
                    />
                  </div>
                  <div className="text-[10px] text-muted mt-1 font-mono">{progress}%</div>
                </div>
              )}
              {a.unlocked && (
                <div
                  className="text-[10px] font-bold uppercase tracking-[.1em] mt-2"
                  style={{ color: a.gradient[0] }}
                >
                  ✓ Freigeschaltet
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

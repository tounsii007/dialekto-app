import { useSession } from './useSession';
import { useLearnKeyboard } from './useLearnKeyboard';
import { SetupScreen } from './SetupScreen';
import { FlashcardScreen } from './FlashcardScreen';
import { SummaryScreen } from './SummaryScreen';

export function Learn() {
  const { session, startSession, flip, rate, prev, reset } = useSession();
  useLearnKeyboard({ session, flip, prev, rate });

  if (!session) {
    return <SetupScreen onStart={startSession} />;
  }
  if (session.idx >= session.cards.length) {
    return (
      <SummaryScreen
        session={session}
        onRestart={() => startSession(session.source)}
        onBack={reset}
      />
    );
  }
  return (
    <FlashcardScreen
      session={session}
      onFlip={flip}
      onRate={rate}
      onPrev={prev}
      onBack={reset}
    />
  );
}

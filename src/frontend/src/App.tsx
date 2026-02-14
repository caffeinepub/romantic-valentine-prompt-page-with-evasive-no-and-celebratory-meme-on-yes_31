import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEvasiveNoButton } from './hooks/useEvasiveNoButton';

export default function App() {
  const [hasAccepted, setHasAccepted] = useState(false);
  const { position, handlePointerEnter, handlePointerDown } = useEvasiveNoButton();

  const handleYesClick = () => {
    setHasAccepted(true);
  };

  if (hasAccepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent opacity-20 animate-pulse" />
        
        <div className="relative z-10 max-w-3xl w-full text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="flex justify-center gap-3 mb-6">
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-bounce" style={{ animationDelay: '0ms' }} />
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-bounce" style={{ animationDelay: '150ms' }} />
            <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-romantic-primary mb-8 drop-shadow-lg">
            Good choice
          </h1>

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 shadow-2xl border-4 border-romantic-primary">
            <img
              src="/assets/generated/valentine-meme-good-choice.dim_1200x900.png"
              alt="Good choice meme"
              className="w-full h-auto rounded-2xl"
            />
          </div>

          <div className="flex justify-center gap-2 mt-8">
            <Heart className="w-8 h-8 text-romantic-accent fill-romantic-accent animate-pulse" />
            <Heart className="w-10 h-10 text-romantic-primary fill-romantic-primary animate-pulse" style={{ animationDelay: '200ms' }} />
            <Heart className="w-8 h-8 text-romantic-accent fill-romantic-accent animate-pulse" style={{ animationDelay: '400ms' }} />
          </div>
        </div>

        <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-romantic-muted z-10">
          <p>
            © {new Date().getFullYear()} · Built with{' '}
            <Heart className="inline w-4 h-4 text-romantic-primary fill-romantic-primary" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'valentine-app')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-romantic-primary hover:text-romantic-accent transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-romantic-light via-white to-romantic-medium opacity-50" />
      
      <div className="relative z-10 max-w-2xl w-full text-center space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="flex justify-center gap-4 mb-8">
          <Heart className="w-16 h-16 text-romantic-primary fill-romantic-primary animate-bounce" style={{ animationDelay: '0ms' }} />
          <Heart className="w-20 h-20 text-romantic-accent fill-romantic-accent animate-bounce" style={{ animationDelay: '200ms' }} />
          <Heart className="w-16 h-16 text-romantic-primary fill-romantic-primary animate-bounce" style={{ animationDelay: '400ms' }} />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-romantic-primary leading-tight drop-shadow-lg">
          ammu Will you be my Valentine?
        </h1>

        <div className="relative h-64 md:h-72 flex items-center justify-center">
          <div className="flex gap-6 md:gap-8">
            <Button
              onClick={handleYesClick}
              size="lg"
              className="text-2xl md:text-3xl px-12 md:px-16 py-8 md:py-10 rounded-full bg-romantic-primary hover:bg-romantic-accent text-white shadow-2xl hover:shadow-romantic-primary/50 transition-all duration-300 hover:scale-110 font-bold border-4 border-white"
            >
              Yes! 💕
            </Button>

            <Button
              onPointerEnter={handlePointerEnter}
              onPointerDown={handlePointerDown}
              onTouchStart={handlePointerDown}
              size="lg"
              variant="outline"
              className="text-2xl md:text-3xl px-12 md:px-16 py-8 md:py-10 rounded-full border-4 border-romantic-muted text-romantic-muted hover:bg-transparent hover:border-romantic-muted hover:text-romantic-muted shadow-xl transition-all duration-200 font-bold absolute touch-none select-none"
              style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              No 😢
            </Button>
          </div>
        </div>

        <p className="text-lg md:text-xl text-romantic-muted italic">
          Choose wisely... 💖
        </p>
      </div>

      <footer className="absolute bottom-4 left-0 right-0 text-center text-sm text-romantic-muted z-10">
        <p>
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-4 h-4 text-romantic-primary fill-romantic-primary" />{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'valentine-app')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-primary hover:text-romantic-accent transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

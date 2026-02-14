import { useState, useCallback, useRef, useEffect } from 'react';

interface Position {
  x: number;
  y: number;
}

export function useEvasiveNoButton() {
  const [position, setPosition] = useState<Position>({ x: 200, y: 0 });
  const containerRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  useEffect(() => {
    const updateContainerSize = () => {
      containerRef.current = {
        width: window.innerWidth,
        height: window.innerHeight,
      };
    };

    updateContainerSize();
    window.addEventListener('resize', updateContainerSize);
    return () => window.removeEventListener('resize', updateContainerSize);
  }, []);

  const moveToRandomPosition = useCallback(() => {
    const padding = 100;
    const buttonWidth = 200;
    const buttonHeight = 80;

    const maxX = containerRef.current.width - padding - buttonWidth;
    const maxY = containerRef.current.height - padding - buttonHeight;
    const minX = padding + buttonWidth / 2;
    const minY = padding + buttonHeight / 2;

    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    setPosition({ x: newX, y: newY });
  }, []);

  const handlePointerEnter = useCallback(() => {
    moveToRandomPosition();
  }, [moveToRandomPosition]);

  const handlePointerDown = useCallback((e: React.PointerEvent | React.TouchEvent) => {
    e.preventDefault();
    moveToRandomPosition();
  }, [moveToRandomPosition]);

  return {
    position,
    handlePointerEnter,
    handlePointerDown,
  };
}

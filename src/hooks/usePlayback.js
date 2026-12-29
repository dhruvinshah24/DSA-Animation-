import { useState, useEffect, useCallback, useRef } from 'react';

export function usePlayback(totalSteps, { onReachEnd } = {}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const reachedEndRef = useRef(false);

  const maxIndex = Math.max(0, totalSteps - 1);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
    reachedEndRef.current = false;
  }, []);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => {
      const next = Math.min(maxIndex, prev + 1);
      if (next === maxIndex && prev !== maxIndex && !reachedEndRef.current && onReachEnd) {
        reachedEndRef.current = true;
        onReachEnd();
      }
      return next;
    });
  }, [maxIndex, onReachEnd]);

  const stepBack = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => {
      if (prev < maxIndex) reachedEndRef.current = false;
      return Math.max(0, prev - 1);
    });
  }, [maxIndex]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && stepIndex >= maxIndex) {
        reachedEndRef.current = false;
        setStepIndex(0);
        return true;
      }
      return !prev;
    });
  }, [stepIndex, maxIndex]);

  const jumpTo = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(maxIndex, idx));
      setIsPlaying(false);
      setStepIndex(clamped);
      if (clamped < maxIndex) reachedEndRef.current = false;
    },
    [maxIndex]
  );

  // Clamp if totalSteps changes (e.g., new custom input)
  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
    reachedEndRef.current = false;
  }, [totalSteps]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= maxIndex) {
      setIsPlaying(false);
      if (!reachedEndRef.current && maxIndex > 0 && onReachEnd) {
        reachedEndRef.current = true;
        onReachEnd();
      }
      return;
    }
    const delayMs = Math.round(920 / speed);
    const timer = setTimeout(() => {
      setStepIndex((prev) => {
        const next = Math.min(maxIndex, prev + 1);
        return next;
      });
    }, delayMs);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, maxIndex, speed, onReachEnd]);

  // Keyboard shortcuts: Space (play/pause), Left/Right arrow (step)
  useEffect(() => {
    const handleKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepForward();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBack();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [togglePlay, stepForward, stepBack]);

  return {
    stepIndex: Math.min(stepIndex, maxIndex),
    isPlaying,
    speed,
    setSpeed,
    togglePlay,
    stepForward,
    stepBack,
    reset,
    jumpTo,
    isAtStart: stepIndex <= 0,
    isAtEnd: stepIndex >= maxIndex,
  };
}

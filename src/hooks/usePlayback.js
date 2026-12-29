import { useState, useEffect, useCallback, useRef } from 'react';

export function usePlayback(totalSteps, { onReachEnd } = {}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const reachedEndRef = useRef(false);
  const prevTotalRef = useRef(totalSteps);

  const maxIndex = Math.max(0, totalSteps - 1);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
    reachedEndRef.current = false;
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(maxIndex, prev + 1));
  }, [maxIndex]);

  const stepBack = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => {
      if (prev <= maxIndex) reachedEndRef.current = false;
      return Math.max(0, prev - 1);
    });
  }, [maxIndex]);

  const togglePlay = useCallback(() => {
    if (!isPlaying && stepIndex >= maxIndex && maxIndex > 0) {
      reachedEndRef.current = false;
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [isPlaying, stepIndex, maxIndex]);

  const jumpTo = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(maxIndex, idx));
      setIsPlaying(false);
      setStepIndex(clamped);
      if (clamped < maxIndex) reachedEndRef.current = false;
    },
    [maxIndex]
  );

  // Reset cleanly when trace length changes (new problem or custom input)
  useEffect(() => {
    if (prevTotalRef.current !== totalSteps) {
      prevTotalRef.current = totalSteps;
      setStepIndex(0);
      setIsPlaying(false);
      reachedEndRef.current = false;
    }
  }, [totalSteps]);

  // Trigger completion callback safely OUTSIDE state updaters
  useEffect(() => {
    if (maxIndex > 0 && stepIndex === maxIndex && !reachedEndRef.current) {
      reachedEndRef.current = true;
      setIsPlaying(false);
      onReachEnd?.();
    }
  }, [stepIndex, maxIndex, onReachEnd]);

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying || stepIndex >= maxIndex) return;
    const delayMs = Math.round(920 / speed);
    const timer = setTimeout(() => {
      setStepIndex((prev) => Math.min(maxIndex, prev + 1));
    }, delayMs);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, maxIndex, speed]);

  // Keyboard shortcuts: Space (play/pause), Left/Right arrow (step)
  // Safely disabled when typing or while any modal/dialog is open
  useEffect(() => {
    const handleKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (document.querySelector('[role="dialog"]')) return;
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
    pause,
    togglePlay,
    stepForward,
    stepBack,
    reset,
    jumpTo,
    isAtStart: stepIndex <= 0,
    isAtEnd: stepIndex >= maxIndex,
  };
}

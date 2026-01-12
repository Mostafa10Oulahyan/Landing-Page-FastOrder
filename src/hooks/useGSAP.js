import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Check for reduced motion preference
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Custom hook for GSAP animations with automatic cleanup
 */
export const useGSAP = (animationCallback, dependencies = []) => {
  const contextRef = useRef();

  useLayoutEffect(() => {
    // Skip animations if user prefers reduced motion
    if (prefersReducedMotion()) {
      return;
    }

    // Create GSAP context for automatic cleanup
    contextRef.current = gsap.context(() => {
      animationCallback(gsap, ScrollTrigger);
    });

    return () => {
      // Cleanup all animations in this context
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, dependencies);

  return contextRef;
};

/**
 * Fade in and slide up animation
 */
export const fadeInUp = (element, options = {}) => {
  const {
    duration = 0.8,
    delay = 0,
    y = 60,
    ease = 'power3.out',
    stagger = 0,
  } = options;

  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0 });
    return;
  }

  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: y,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease,
      stagger,
    }
  );
};

/**
 * Scale in animation
 */
export const scaleIn = (element, options = {}) => {
  const {
    duration = 0.6,
    delay = 0,
    scale = 0.8,
    ease = 'back.out(1.2)',
    stagger = 0,
  } = options;

  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, scale: 1 });
    return;
  }

  gsap.fromTo(
    element,
    {
      opacity: 0,
      scale: scale,
    },
    {
      opacity: 1,
      scale: 1,
      duration,
      delay,
      ease,
      stagger,
    }
  );
};

/**
 * Floating animation loop
 */
export const floatingAnimation = (element, options = {}) => {
  const {
    duration = 3,
    y = 20,
    ease = 'sine.inOut',
  } = options;

  if (prefersReducedMotion()) {
    return;
  }

  gsap.to(element, {
    y: y,
    duration,
    ease,
    repeat: -1,
    yoyo: true,
  });
};

/**
 * Scroll-triggered reveal animation
 */
export const scrollReveal = (element, options = {}) => {
  const {
    duration = 0.8,
    y = 60,
    opacity = 0,
    ease = 'power3.out',
    start = 'top 80%',
    end = 'bottom 20%',
    markers = false,
    once = true,
  } = options;

  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0 });
    return;
  }

  gsap.fromTo(
    element,
    {
      opacity,
      y,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      ease,
      scrollTrigger: {
        trigger: element,
        start,
        end,
        markers,
        once,
      },
    }
  );
};

/**
 * Stagger scroll reveal for multiple elements
 */
export const staggerScrollReveal = (elements, options = {}) => {
  const {
    duration = 0.8,
    y = 60,
    stagger = 0.15,
    ease = 'power3.out',
    start = 'top 80%',
    once = true,
  } = options;

  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0 });
    return;
  }

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease,
      scrollTrigger: {
        trigger: elements[0],
        start,
        once,
      },
    }
  );
};

/**
 * Progress line animation
 */
export const progressLine = (element, options = {}) => {
  const {
    duration = 1,
    ease = 'power2.out',
    start = 'top 60%',
  } = options;

  if (prefersReducedMotion()) {
    gsap.set(element, { scaleX: 1 });
    return;
  }

  gsap.fromTo(
    element,
    {
      scaleX: 0,
      transformOrigin: 'left center',
    },
    {
      scaleX: 1,
      duration,
      ease,
      scrollTrigger: {
        trigger: element,
        start,
        once: true,
      },
    }
  );
};

/**
 * Pulse animation
 */
export const pulseAnimation = (element, options = {}) => {
  const {
    duration = 2,
    scale = 1.05,
    ease = 'sine.inOut',
  } = options;

  if (prefersReducedMotion()) {
    return;
  }

  gsap.to(element, {
    scale,
    duration,
    ease,
    repeat: -1,
    yoyo: true,
  });
};

/**
 * Sequential step animation
 */
export const sequentialSteps = (elements, options = {}) => {
  const {
    duration = 0.6,
    stagger = 0.3,
    y = 40,
    ease = 'power2.out',
    start = 'top 70%',
  } = options;

  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0 });
    return;
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: elements[0],
      start,
      once: true,
    },
  });

  timeline.fromTo(
    elements,
    {
      opacity: 0,
      y,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease,
    }
  );

  return timeline;
};

export default useGSAP;

import { useEffect } from 'react';

export const useGlobalEffects = () => {
  /* ─────────────────────────────────────────
     1. RIPPLE — click anywhere creates a wave
  ───────────────────────────────────────── */
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 0; height: 0;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        background: radial-gradient(circle, rgba(148,163,184,0.25) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9998;
        animation: rippleAnim 0.7s ease-out forwards;
      `;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  /* ─────────────────────────────────────────
     2. TILT 3D — cards tilt on mouse move
  ───────────────────────────────────────── */
  useEffect(() => {
    const applyTilt = (el: HTMLElement) => {
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotY = ((x - cx) / cx) * 8;
        const rotX = -((y - cy) / cy) * 6;
        el.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
        el.style.transition = 'transform 0.08s linear';
      };
      const onLeave = () => {
        el.style.transform =
          'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        el.style.transition = 'transform 0.4s ease';
      };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      (el as HTMLElement & { _tiltCleanup?: () => void })._tiltCleanup = () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    };

    // Apply after DOM settles
    const timer = setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach(applyTilt);
    }, 800);

    return () => {
      clearTimeout(timer);
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        (el as HTMLElement & { _tiltCleanup?: () => void })._tiltCleanup?.();
      });
    };
  }, []);

  /* ─────────────────────────────────────────
     3. MAGNETIC BUTTONS — buttons attract cursor
  ───────────────────────────────────────── */
  useEffect(() => {
    const timer = setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>('[data-magnetic]')
        .forEach((btn) => {
          const onMove = (e: MouseEvent) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
            btn.style.transition = 'transform 0.15s ease';
          };
          const onLeave = () => {
            btn.style.transform = 'translate(0,0)';
            btn.style.transition = 'transform 0.45s cubic-bezier(0.23,1,0.32,1)';
          };
          btn.addEventListener('mousemove', onMove);
          btn.addEventListener('mouseleave', onLeave);
        });
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  /* ─────────────────────────────────────────
     4. SMOOTH SECTION REVEAL — extra fade+slide
        (supplements framer-motion)
  ───────────────────────────────────────── */
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes rippleAnim {
        0%   { width: 0px; height: 0px; opacity: 1; }
        100% { width: 300px; height: 300px; opacity: 0; }
      }
      @keyframes floatUpIn {
        from { opacity: 0; transform: translateY(32px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .reveal-hidden {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.7s ease, transform 0.7s ease;
      }
      .reveal-visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
      /* smooth scroll for the whole page */
      html { scroll-behavior: smooth; }
      /* selection color */
      ::selection {
        background: rgba(139,92,246,0.35);
        color: #f1f5f9;
      }
    `;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);

  /* ─────────────────────────────────────────
     5. GLOWING TRAIL on nav items
  ───────────────────────────────────────── */
  useEffect(() => {
    let trail: HTMLDivElement | null = null;

    const showTrail = (e: MouseEvent) => {
      if (!trail) {
        trail = document.createElement('div');
        trail.style.cssText = `
          position: fixed;
          width: 6px; height: 6px;
          border-radius: 50%;
          background: rgba(56,189,248,0.7);
          box-shadow: 0 0 10px 3px rgba(56,189,248,0.4);
          pointer-events: none;
          z-index: 9997;
          transition: opacity 0.3s;
        `;
        document.body.appendChild(trail);
      }
      trail.style.left = `${e.clientX - 3}px`;
      trail.style.top = `${e.clientY - 3}px`;
      trail.style.opacity = '1';
    };

    const hideTrail = () => {
      if (trail) trail.style.opacity = '0';
    };

    const nav = document.querySelector('nav');
    if (nav) {
      nav.addEventListener('mousemove', showTrail as EventListener);
      nav.addEventListener('mouseleave', hideTrail);
    }

    return () => {
      if (nav) {
        nav.removeEventListener('mousemove', showTrail as EventListener);
        nav.removeEventListener('mouseleave', hideTrail);
      }
      trail?.remove();
    };
  }, []);
};

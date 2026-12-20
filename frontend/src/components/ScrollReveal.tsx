'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollReveal() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Hero-Objekte laufen über das Settle-Intro, nicht über den generischen Reveal
    const els = gsap.utils
      .toArray<HTMLElement>('[data-reveal]')
      .filter((el) => !el.closest('.collage'))
    if (reduced) {
      gsap.set('[data-reveal]', { autoAlpha: 1, y: 0 })
      return
    }
    const triggers = els.map((el) =>
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
          // Inline-Transform nach dem Reveal räumen — sonst killt sie die
          // CSS-Rotationen der Objekte (Kipp-Winkel der Collage).
          // Opacity bleibt inline stehen (1) gegen die CSS-Voreinstellung.
          clearProps: 'transform,visibility',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }
      ).scrollTrigger!
    )

    // Hero: Objekte werden auf den Tisch gelegt — gestaffelt mit leichtem Overshoot
    const settle = gsap.fromTo(
      '.collage .obj',
      { autoAlpha: 0, y: 30, scale: 0.985 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.5)',
        stagger: 0.06,
        delay: 0.15,
        clearProps: 'transform,visibility',
      }
    )

    // Dezente Parallax auf Cutouts + Board (Rotationen mitziehen, damit die
    // Inline-Transform die CSS-Kipp-Winkel nicht überschreibt)
    const parallax: Array<[string, number, number]> = [
      ['.c-cut1', 40, 0],
      ['.c-cut2', -30, 0],
      ['.c-cut3', 55, 3],
      ['.c-board', -22, 1.6],
    ]
    const par = parallax.map(([sel, dist, rot]) =>
      gsap.to(sel, {
        y: dist,
        rotation: rot,
        ease: 'none',
        scrollTrigger: { trigger: '.collage', start: 'top top', end: 'bottom top', scrub: true },
      }).scrollTrigger!
    )

    return () => {
      triggers.forEach((t) => t.kill())
      settle.kill()
      par.forEach((t) => t.kill())
    }
  }, [])
  return null
}
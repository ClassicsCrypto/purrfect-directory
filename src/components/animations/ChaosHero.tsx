'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

const WEB3_LOGOS = [
  'ETH', 'BTC', 'SOL', 'BAYC', 'PUNKS', 'UNI', 'AAVE', 'LINK',
  'DOGE', 'PEPE', 'NFT', 'DAPP', 'DAO', 'DEFI', 'L2', 'ARB',
  'OP', 'BASE', 'POLY', 'AVAX', 'BNB', 'CAKE', 'GMX', 'PERP',
  'BLUR', 'OS', 'X2Y2', 'SUDO', 'ZORA', 'LENS'
]

const colors = ['border-purple-500', 'border-cyan-500', 'border-amber-500']

gsap.registerPlugin(ScrollTrigger)

export default function ChaosHero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const logosRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current || !logosRef.current) return

    const logos = logosRef.current.querySelectorAll('.web3-logo')

    // Initial chaos: scatter logos randomly
    gsap.set(logos, {
      x: () => Math.random() * window.innerWidth - window.innerWidth / 2,
      y: () => Math.random() * window.innerHeight - window.innerHeight / 2,
      rotation: () => Math.random() * 360,
      opacity: 0.2,
    })

    // Floating animation for each logo
    logos.forEach((logo, i) => {
      gsap.to(logo, {
        y: '+=30',
        duration: 2 + Math.random() * 2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        delay: i * 0.05,
      })
    })

    // ScrollTrigger: organize into grid at 20% scroll
    ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: '20% top',
      scrub: false,
      onEnter: () => {
        const tl = gsap.timeline()

        // Move to 6-column grid
        tl.to(logos, {
          x: (i) => (i % 6) * 180 - 450,
          y: (i) => Math.floor(i / 6) * 80 - 200,
          rotation: 0,
          opacity: 1,
          duration: 2,
          stagger: 0.05,
          ease: 'power2.out',
        })

        // Fade in tagline after pills settle
        tl.to(
          '.hero-tagline',
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
          },
          '-=0.5'
        )
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      <div ref={logosRef} className="absolute inset-0 flex items-center justify-center">
        {WEB3_LOGOS.map((logo, i) => (
          <div
            key={i}
            className={`web3-logo absolute px-4 py-2 rounded-full bg-[#0a0a1a] border ${colors[i % 3]} font-mono text-sm`}
            style={{ willChange: 'transform' }}
          >
            {logo}
          </div>
        ))}
      </div>

      <div className="hero-tagline relative z-10 text-center opacity-0 translate-y-10">
        <h1 className="text-6xl font-bold mb-4 text-[#f59e0b]">
          Every corner of Web3. One place.
        </h1>
        <p className="text-2xl text-[#06b6d4] mb-8">
          Directory • Rankings • Comparisons
        </p>
        <Link
          href="/directory"
          className="inline-block px-8 py-4 bg-[#7c3aed] hover:bg-[#7c3aed]/80 rounded-lg text-lg font-semibold transition-colors"
        >
          Explore the Directory →
        </Link>
      </div>
    </section>
  )
}

'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Props {
  target: number
  duration?: number
  prefix?: string
  suffix?: string
}

export default function CounterNumber({ target, duration = 2, prefix = '', suffix = '' }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const obj = { value: 0 }
    gsap.to(obj, {
      value: target,
      duration,
      ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      onUpdate: () => {
        if (ref.current) ref.current.textContent = prefix + Math.round(obj.value).toLocaleString() + suffix
      }
    })
  }, [target, duration, prefix, suffix])

  return <span ref={ref}>{prefix}0{suffix}</span>
}

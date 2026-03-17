import { useEffect, useState } from 'react'

const WORDS = ['DSA in Java', 'Backend Development', 'System Design', 'Problem Solving', 'Open Source']

export default function TypingEffect() {
  const [wordIdx, setWordIdx] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [speed, setSpeed] = useState(120)

  useEffect(() => {
    const current = WORDS[wordIdx]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length + 1 === current.length) {
          setSpeed(1800)
          setIsDeleting(true)
        } else {
          setSpeed(100)
        }
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length - 1 === 0) {
          setIsDeleting(false)
          setWordIdx((wordIdx + 1) % WORDS.length)
          setSpeed(200)
        } else {
          setSpeed(60)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIdx, speed])

  return (
    <span>
      <span className="neon-text-cyan font-mono">{text}</span>
      <span className="typing-cursor" />
    </span>
  )
}

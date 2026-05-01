import { useEffect, useMemo, useState } from 'react'
import './Deal.scss'
import cross from '../../assets/svg/cross.svg'

const INITIAL_SECONDS = 59 * 60 + 59

function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export default function Deal() {
  const [isVisible, setIsVisible] = useState(true)
  const [timeLeft, setTimeLeft] = useState(INITIAL_SECONDS)
  const [isRunning, setIsRunning] = useState(true)

  useEffect(() => {
    if (!isRunning || timeLeft === 0) {
      return undefined
    }

    const intervalId = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          return 0
        }

        return previous - 1
      })
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isRunning, timeLeft])

  useEffect(() => {
    if (timeLeft === 0) {
      setIsRunning(false)
    }
  }, [timeLeft])

  const isExpired = timeLeft === 0
  const stopButtonText = isRunning ? 'стоп' : 'возобновить'
  const timeLabel = useMemo(
    () => (isExpired ? 'таймер истёк' : formatTime(timeLeft)),
    [isExpired, timeLeft],
  )

  const handleRestart = () => {
    setTimeLeft(INITIAL_SECONDS)
    setIsRunning((previous) => (isExpired ? true : previous))
  }

  if (!isVisible) {
    return null
  }

  return (
    <div className="deal">
      <h2 className="deal__title">Deal of the Day</h2>
      <p className="deal__text">
        Register now to unlock exclusive offers and <br /> discounts
      </p>
      <p className="deal__text">Offer expires in:</p>
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        className="deal__cross"
        aria-label="Close deal"
      >
        <img src={cross} alt="" />
      </button>
      <div className="deal__time">{timeLabel}</div>
      <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
        <button
          type="button"
          onClick={() => setIsRunning((previous) => !previous)}
          disabled={isExpired}
        >
          {stopButtonText}
        </button>
        <button
          type="button"
          onClick={handleRestart}
          style={isExpired ? { fontWeight: 700 } : undefined}
        >
          рестарт
        </button>
      </div>
    </div>
  )
}
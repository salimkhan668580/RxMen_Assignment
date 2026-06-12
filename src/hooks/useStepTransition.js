import { useCallback, useEffect, useState } from 'react'

export function useStepTransition(totalSteps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [previousStep, setPreviousStep] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const goToNextStep = useCallback(() => {
    if (isAnimating || currentStep >= totalSteps - 1) return

    setPreviousStep(currentStep)
    setCurrentStep((step) => step + 1)
    setIsAnimating(true)
  }, [currentStep, isAnimating, totalSteps])

  useEffect(() => {
    if (!isAnimating) return undefined

    const timer = window.setTimeout(() => {
      setPreviousStep(null)
      setIsAnimating(false)
    }, 2000) // Synced to GROW_DURATION in StepScene.jsx

    return () => window.clearTimeout(timer)
  }, [isAnimating, currentStep])

  return {
    currentStep,
    previousStep,
    isAnimating,
    isLastStep: currentStep >= totalSteps - 1,
    goToNextStep,
  }
}

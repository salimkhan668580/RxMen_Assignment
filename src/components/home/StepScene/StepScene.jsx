import { motion } from 'framer-motion'
import './StepScene.css'

export function StepScene({
  id,
  image,
  alt,
  variant,
  shape,
  align = 'center',
  onClick,
  isInteractive,
}) {
  // Continuous "dive into the image" zoom — matched to the source animation
  // video. The incoming step seeds small and OPAQUE at the center (as if it
  // emerges from the phone screen / the focal point of the previous scene) and
  // scales up to fill the frame. The previous step stays fully visible and
  // keeps zooming HARD past the frame, so only its edges sweep by while the new
  // scene takes over the center — reading as one continuous dive rather than a
  // crossfade. It fades only at the very tail so its removal isn't abrupt.
  const GROW_DURATION = 2.0; // Synced to the timeout in useStepTransition.js

  const motionVariants = {
    initial: {
      scale: 0.16, // Small centered seed (~phone-screen size in the video)
      opacity: 1, // Opaque from the start so it cleanly covers the old center
    },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: GROW_DURATION,
        ease: [0.16, 1, 0.3, 1], // Premium easeOutExpo — fast open, soft settle
      },
    },
    exit: {
      // Zoom far past the frame (3x) while staying fully visible for most of the
      // dive — only its edges remain on screen, sweeping outward. Fade out only
      // in the last 15% so the swap to the next step isn't a hard cut.
      scale: 3,
      opacity: [1, 1, 0],
      transition: {
        duration: GROW_DURATION,
        ease: [0.16, 1, 0.3, 1],
        opacity: { duration: GROW_DURATION, times: [0, 0.85, 1] },
      },
    },
  };

  // Determine state mapping based on current variant prop
  let animateState = 'animate'
  let initialState = 'initial'

  if (variant === 'exit') {
    animateState = 'exit'
    initialState = 'animate'
  } else if (variant === 'enter-active') {
    animateState = 'animate'
    initialState = 'initial'
  } else if (variant === 'idle') {
    animateState = 'animate'
    initialState = 'animate'
  }

  return (
    <motion.button
      type="button"
      initial={initialState}
      animate={animateState}
      variants={motionVariants}
      className={`step-scene step-scene--id-${id} step-scene--shape-${shape} step-scene--align-${align} step-scene--${variant}`}
      onClick={onClick}
      disabled={!isInteractive}
      aria-label={alt}
    >
      <div className="step-scene__frame">
        <img className="step-scene__image" src={image} alt={alt} draggable={false} />
      </div>
    </motion.button>
  )
}


import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  ValueAnimationTransition,
} from "motion/react";

import { useDimensions } from "@/hooks/use-dimensions";
import { useElasticLineEvents } from "@/hooks/use-elastic-line-events";

interface ElasticLineProps {
  isVertical?: boolean;
  grabThreshold?: number;
  releaseThreshold?: number;
  strokeWidth?: number;
  transition?: ValueAnimationTransition;
  animateInTransition?: ValueAnimationTransition;
  className?: string;
  // New color props
  defaultColor?: string;
  hoverColor?: string;
  grabColor?: string;
  glowIntensity?: number;
}

const ElasticLine: React.FC<ElasticLineProps> = ({
  isVertical = false,
  grabThreshold = 5,
  releaseThreshold = 100,
  strokeWidth = 2,
  transition = {
    type: "spring",
    stiffness: 300,
    damping: 5,
  },
  animateInTransition = {
    duration: 0.3,
    ease: "easeInOut",
  },
  className,
  defaultColor = "rgb(100, 116, 139)", // slate-500
  hoverColor = "rgb(59, 130, 246)", // blue-500
  grabColor = "rgb(239, 68, 68)", // red-500
  glowIntensity = 8,
}) => {
  const containerRef = useRef<SVGSVGElement>(null);
  const dimensions = useDimensions(containerRef);
  const pathRef = useRef<SVGPathElement>(null);
  const [hasAnimatedIn, setHasAnimatedIn] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Clamp releaseThreshold to container dimensions
  const clampedReleaseThreshold = Math.min(
    releaseThreshold,
    isVertical ? dimensions.width / 2 : dimensions.height / 2
  );

  const { isGrabbed, controlPoint } = useElasticLineEvents(
    containerRef,
    isVertical,
    grabThreshold,
    clampedReleaseThreshold
  );

  const x = useMotionValue(dimensions.width / 2);
  const y = useMotionValue(dimensions.height / 2);
  const pathLength = useMotionValue(0);

  // Color and glow motion values
  const strokeColor = useMotionValue(defaultColor);
  const glowOpacity = useMotionValue(0);
  const strokeWidthMotion = useMotionValue(strokeWidth);

  // Determine current color based on state
  const getCurrentColor = () => {
    if (isGrabbed) return grabColor;
    if (isHovering) return hoverColor;
    return defaultColor;
  };

  // Handle color transitions
  useEffect(() => {
    const targetColor = getCurrentColor();
    const targetGlow = isHovering || isGrabbed ? 0.6 : 0;
    const targetStrokeWidth = isGrabbed ? strokeWidth * 1.5 : strokeWidth;

    animate(strokeColor, targetColor, {
      duration: 0.2,
      ease: "easeOut",
    });

    animate(glowOpacity, targetGlow, {
      duration: 0.3,
      ease: "easeOut",
    });

    animate(strokeWidthMotion, targetStrokeWidth, {
      duration: 0.2,
      ease: "easeOut",
    });
  }, [isHovering, isGrabbed, strokeWidth]);

  useEffect(() => {
    // Initial draw animation
    if (!hasAnimatedIn && dimensions.width > 0 && dimensions.height > 0) {
      animate(pathLength, 1, {
        ...animateInTransition,
        onComplete: () => setHasAnimatedIn(true),
      });
    }
    x.set(dimensions.width / 2);
    y.set(dimensions.height / 2);
  }, [dimensions, hasAnimatedIn]);

  useEffect(() => {
    if (!isGrabbed && hasAnimatedIn) {
      animate(x, dimensions.width / 2, transition);
      animate(y, dimensions.height / 2, transition);
    }
  }, [isGrabbed]);

  useAnimationFrame(() => {
    if (isGrabbed) {
      x.set(controlPoint.x);
      y.set(controlPoint.y);
    }

    const controlX = hasAnimatedIn ? x.get() : dimensions.width / 2;
    const controlY = hasAnimatedIn ? y.get() : dimensions.height / 2;

    pathRef.current?.setAttribute(
      "d",
      isVertical
        ? `M${dimensions.width / 2} 0Q${controlX} ${controlY} ${
            dimensions.width / 2
          } ${dimensions.height}`
        : `M0 ${dimensions.height / 2}Q${controlX} ${controlY} ${
            dimensions.width
          } ${dimensions.height / 2}`
    );
  });

  // Create unique IDs for gradients and filters
  const gradientId = `elasticGradient-${Math.random()
    .toString(36)
    .substr(2, 9)}`;
  const filterId = `elasticGlow-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <svg
      ref={containerRef}
      className={`w-full h-full cursor-pointer ${className}`}
      viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
      preserveAspectRatio="none"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <defs>
        {/* Gradient definition */}
        <motion.linearGradient
          id={gradientId}
          gradientUnits="objectBoundingBox"
        >
          <motion.stop
            offset="0%"
            style={{
              stopColor: strokeColor,
              stopOpacity: 0.8,
            }}
          />
          <motion.stop
            offset="50%"
            style={{
              stopColor: strokeColor,
              stopOpacity: 1,
            }}
          />
          <motion.stop
            offset="100%"
            style={{
              stopColor: strokeColor,
              stopOpacity: 0.8,
            }}
          />
        </motion.linearGradient>

        {/* Glow filter */}
        <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
          <motion.feGaussianBlur
            stdDeviation={glowIntensity}
            result="coloredBlur"
          />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glow layer */}
      <motion.path
        ref={pathRef}
        stroke={strokeColor}
        strokeWidth={strokeWidthMotion}
        style={{
          pathLength,
          opacity: glowOpacity,
          filter: `url(#${filterId})`,
        }}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Main line */}
      <motion.path
        ref={pathRef}
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidthMotion}
        initial={{ pathLength: 0 }}
        style={{ pathLength }}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="drop-shadow-sm"
      />

      {/* Interactive area overlay for better hover detection */}
      <motion.path
        ref={pathRef}
        stroke="transparent"
        strokeWidth={Math.max(strokeWidth * 3, 10)}
        style={{ pathLength }}
        fill="none"
        strokeLinecap="round"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      />
    </svg>
  );
};

export default ElasticLine;

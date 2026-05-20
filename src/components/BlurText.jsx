// ReactBits BlurText - from reactbits.dev (framer-motion variant)
import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const BlurText = ({
  text = '',
  delay = 0.05,
  className = '',
  animateBy = 'words',
  direction = 'top',
  style = {},
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const elements = animateBy === 'words' ? text.split(' ') : text.split('');

  const getDirectionOffset = () => {
    switch (direction) {
      case 'top': return { y: -20 };
      case 'bottom': return { y: 20 };
      case 'left': return { x: -20 };
      case 'right': return { x: 20 };
      default: return { y: 20 };
    }
  };

  const offset = getDirectionOffset();

  return (
    <p ref={ref} className={className} style={{ display: 'flex', flexWrap: 'wrap', ...style }}>
      {elements.map((segment, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, filter: 'blur(12px)', ...offset }}
          animate={isInView ? { opacity: 1, filter: 'blur(0px)', y: 0, x: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: index * delay,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          style={{ display: 'inline-block', willChange: 'transform, opacity, filter' }}
        >
          {segment}
          {animateBy === 'words' && index < elements.length - 1 && '\u00A0'}
        </motion.span>
      ))}
    </p>
  );
};

export default BlurText;

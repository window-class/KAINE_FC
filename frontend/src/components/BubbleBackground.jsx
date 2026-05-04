import React from 'react';

const bubbles = [
  { left: '4%', size: 46, delay: '-1s', duration: '15s', drift: '-28px', endDrift: '22px' },
  { left: '11%', size: 18, delay: '-8s', duration: '11s', drift: '42px', endDrift: '-34px' },
  { left: '19%', size: 62, delay: '-4s', duration: '18s', drift: '-54px', endDrift: '43px' },
  { left: '28%', size: 28, delay: '-12s', duration: '13s', drift: '30px', endDrift: '-24px' },
  { left: '37%', size: 76, delay: '-7s', duration: '20s', drift: '58px', endDrift: '-46px' },
  { left: '49%', size: 22, delay: '-2s', duration: '12s', drift: '-36px', endDrift: '29px' },
  { left: '58%', size: 54, delay: '-10s', duration: '17s', drift: '48px', endDrift: '-38px' },
  { left: '67%', size: 34, delay: '-5s', duration: '14s', drift: '-44px', endDrift: '35px' },
  { left: '76%', size: 88, delay: '-14s', duration: '22s', drift: '64px', endDrift: '-51px' },
  { left: '86%', size: 26, delay: '-6s', duration: '12s', drift: '-26px', endDrift: '21px' },
  { left: '94%', size: 48, delay: '-11s', duration: '16s', drift: '34px', endDrift: '-27px' },
  { left: '43%', size: 16, delay: '-16s', duration: '10s', drift: '-20px', endDrift: '16px' },
];

export const BubbleBackground = () => {
  return (
    <div className="bubble-background" aria-hidden="true">
      {bubbles.map((bubble, index) => (
        <span
          key={index}
          className="bubble"
          style={{
            left: bubble.left,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDelay: bubble.delay,
            animationDuration: bubble.duration,
            '--bubble-drift': bubble.drift,
            '--bubble-end-drift': bubble.endDrift,
          }}
        />
      ))}
    </div>
  );
};

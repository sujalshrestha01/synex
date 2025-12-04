import React from 'react';
import './GradientBackground.css';

const GradientBackground = ({ className = "" }) => (
  <svg 
    className={`gradient-background-svg ${className}`}
    width="100%" 
    height="100%" 
    viewBox="0 0 1920 1425" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <filter id="filter0_f_gradient" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
        <feGaussianBlur stdDeviation="187" result="effect1_foregroundBlur"/>
      </filter>
      <filter id="filter1_f_gradient" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
        <feGaussianBlur stdDeviation="112" result="effect1_foregroundBlur"/>
      </filter>
      <filter id="filter2_f_gradient" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
        <feGaussianBlur stdDeviation="112" result="effect1_foregroundBlur"/>
      </filter>
      <filter id="filter3_f_gradient" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
        <feGaussianBlur stdDeviation="112" result="effect1_foregroundBlur"/>
      </filter>
      <filter id="filter4_f_gradient" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
        <feGaussianBlur stdDeviation="197" result="effect1_foregroundBlur"/>
      </filter>
    </defs>
    <g>
      <rect width="1920" height="1425" fill="white"/>
      <g>
        <g filter="url(#filter0_f_gradient)">
          <ellipse cx="958.912" cy="-98.3331" rx="1881.88" ry="767.937" fill="#29317E"/>
        </g>
        <g filter="url(#filter1_f_gradient)">
          <path d="M2840.79 -44.6739C2840.79 379.446 1998.25 723.263 958.912 723.263C-80.4235 723.263 -922.971 379.446 -922.971 -44.6739C-922.971 -468.794 -80.4235 493.35 958.912 493.35C1998.25 493.35 2840.79 -468.794 2840.79 -44.6739Z" fill="#054EF8"/>
        </g>
        <g style={{mixBlendMode: 'hue'}} filter="url(#filter2_f_gradient)">
          <path d="M2840.79 -44.6739C2840.79 379.446 1998.25 723.263 958.912 723.263C-80.4235 723.263 -922.971 379.446 -922.971 -44.6739C-922.971 -468.794 -80.4235 493.35 958.912 493.35C1998.25 493.35 2840.79 -468.794 2840.79 -44.6739Z" fill="#2F00FF" fillOpacity="0.9"/>
        </g>
        <g filter="url(#filter3_f_gradient)">
          <path d="M2840.79 155.739C2840.79 579.858 1998.25 923.675 958.912 923.675C-80.4235 923.675 -922.971 579.858 -922.971 155.739C-922.971 -268.381 -80.4235 693.763 958.912 693.763C1998.25 693.763 2840.79 -268.381 2840.79 155.739Z" fill="#F6F6FF"/>
        </g>
        <g filter="url(#filter4_f_gradient)">
          <ellipse cx="958.589" cy="-307.174" rx="1157.65" ry="767.937" fill="#090A19"/>
        </g>
      </g>
    </g>
  </svg>
);

export default GradientBackground;
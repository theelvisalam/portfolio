'use client'

import React, { useRef, useEffect } from 'react';

const CanvasAnimation = () => {

  const canvasRef  = useRef(null);

  useEffect(() => {

    const canvas = canvasRef.current;

    if (!canvas) return;
    const ctx = canvas.getContext('2d');

  }, []);

  return (

  );
};

export default CanvasAnimation;

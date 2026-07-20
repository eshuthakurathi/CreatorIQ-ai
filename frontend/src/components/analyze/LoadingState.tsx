"use client";

import { useEffect, useState } from "react";

export default function LoadingState() {

  const [step, setStep] = useState(0);


  const steps = [
    "Analyzing video...",
    "Pulling transcript...",
    "Fetching video metadata...",
    "Detecting hooks and retention patterns...",
    "Generating AI insights..."
  ];


  useEffect(() => {

    const interval = setInterval(() => {

      setStep((prev) => {

        if (prev < steps.length - 1) {
          return prev + 1;
        }

        return prev;

      });

    }, 2000);


    return () => clearInterval(interval);

  }, []);



  return (

    <div className="mt-6 text-center">

      <p className="text-sm font-medium text-slate-900">
        {steps[step]}
        <span className="animate-pulse">...</span>
      </p>

    </div>

  );

}
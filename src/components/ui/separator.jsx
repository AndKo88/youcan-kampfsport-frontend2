import React from 'react';

// Vereinfachte Separator-Komponente, die keine externen Pakete benötigt.
// Sie funktioniert wie ein einfacher Trennstrich.
export function Separator({ className }) {
  return (
    <div
      className={`h-[1px] w-full shrink-0 bg-gray-200 ${className}`}
      role="separator"
    />
  );
}
import React from "react";

interface LocalizedPairProps {
  en: React.ReactNode;
  ta?: string;
  className?: string;
}

export const LText: React.FC<LocalizedPairProps> = ({ en, className }) => {
  if (className) {
    return <span className={className}>{en}</span>;
  }
  return <>{en}</>;
};

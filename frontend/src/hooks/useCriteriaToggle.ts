import { useState } from 'react';

export function useCriteriaToggle() {
  const [selectedCriteria, setSelectedCriteria] = useState<string[]>([]);

  function toggleCriteria(id: string) {
    setSelectedCriteria((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }

      return [...prev, id];
    });
  }

  return { selectedCriteria, toggleCriteria };
}

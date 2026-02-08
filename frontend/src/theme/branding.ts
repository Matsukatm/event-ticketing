/**
 * Applies branding colors to the document via CSS variables
 */
export const applyBranding = (colors: {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
}) => {
  const root = document.documentElement;
  root.style.setProperty('--primary-color', colors.primaryColor);
  root.style.setProperty('--secondary-color', colors.secondaryColor);
  root.style.setProperty('--accent-color', colors.accentColor);
  root.style.setProperty('--font-family', colors.fontFamily);
};

/**
 * Reset branding to defaults
 */
export const resetBranding = () => {
  const root = document.documentElement;
  root.style.removeProperty('--primary-color');
  root.style.removeProperty('--secondary-color');
  root.style.removeProperty('--accent-color');
  root.style.removeProperty('--font-family');
};

/**
 * Convert hex color to RGB
 */
export const hexToRgb = (
  hex: string
): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

/**
 * Generate tailwind color classes based on event branding
 */
export const getBrandingClasses = (eventColor: string): string => {
  // Map common event colors to tailwind equivalents
  const colorMap: Record<string, string> = {
    '#3b82f6': 'blue',
    '#ef4444': 'red',
    '#10b981': 'emerald',
    '#f59e0b': 'amber',
    '#8b5cf6': 'violet',
    '#ec4899': 'pink',
  };

  return colorMap[eventColor.toLowerCase()] || 'blue';
};

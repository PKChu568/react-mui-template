/**
 * Service Card Background Colors
 * Colors used for different service cards in the overview
 */

export const ServiceColors = {
  // Light theme service card backgrounds
  light: {
    projects: '#e8e6f598',      // Light purple/lavender
    settings: '#E3F2FD98',      // Light blue
  },

  // Global search result avatar backgrounds (pastel chips per entity type)
  searchResult: {
    project: '#FFF3E0',      // Light orange
    task: '#E3F2FD',         // Light blue
    default: '#F5F5F5',      // Fallback
  },
} as const;

export type ServiceColorKeys = keyof typeof ServiceColors.light;

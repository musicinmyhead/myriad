export interface MyriadPlayerSettings {
  accessibility: {
    preferred_language: string;
    dyslexia_support: boolean;
    contrast_support: boolean;
  };
  [extra: string]: any;
}
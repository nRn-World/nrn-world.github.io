export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductEditorialContent {
  problemSolved: string;
  howToUseSteps: string[];
  realFeatures: string[];
  limitations: string[];
  privacyAndLawfulUse: string;
  faq: ProductFaqItem[];
}

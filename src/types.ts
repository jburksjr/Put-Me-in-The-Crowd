export type AppState = 'upload' | 'generating' | 'result';

export interface GenerationOptions {
  country: string;
  expression: string;
  pose: string;
  stadium: string;
}

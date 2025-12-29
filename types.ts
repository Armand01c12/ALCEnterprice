
export interface Proposal {
  id: string;
  imageUrl: string;
  style: string;
  optionLabel: string;
  variations: string[];
}

export interface Project {
  id: string;
  title: string;
  style: string;
  time: string;
  imageUrl: string;
  thumbs: string[];
}

export type AppState = {
  originalImage: string | null;
  proposals: Proposal[];
  selectedStyle: string;
  isGenerating: boolean;
};

import { create } from "zustand";

export type StudioStep = 1 | 2 | 3 | 4;

export interface VoiceSettings {
  speed: number; // 0.5 - 1.5
  pitch: number; // -3 - +3
  emotion: "平静" | "愉悦" | "坚定" | "激昂" | "温柔";
}

interface StudioState {
  currentStep: StudioStep;
  selectedPersonaId: string | null;
  script: string;
  voice: VoiceSettings;
  renderProgress: number;
  isRendering: boolean;
  setStep: (s: StudioStep) => void;
  next: () => void;
  prev: () => void;
  selectPersona: (id: string) => void;
  setScript: (s: string) => void;
  setVoice: (patch: Partial<VoiceSettings>) => void;
  startRender: () => void;
  setRenderProgress: (n: number) => void;
  finishRender: () => void;
  reset: () => void;
}

export const useStudioStore = create<StudioState>((set) => ({
  currentStep: 1,
  selectedPersonaId: null,
  script: "",
  voice: { speed: 1.0, pitch: 0, emotion: "平静" },
  renderProgress: 0,
  isRendering: false,
  setStep: (s) => set({ currentStep: s }),
  next: () =>
    set((state) => {
      const n = Math.min(4, state.currentStep + 1) as StudioStep;
      return { currentStep: n };
    }),
  prev: () =>
    set((state) => {
      const n = Math.max(1, state.currentStep - 1) as StudioStep;
      return { currentStep: n };
    }),
  selectPersona: (id) => set({ selectedPersonaId: id }),
  setScript: (s) => set({ script: s }),
  setVoice: (patch) =>
    set((state) => ({ voice: { ...state.voice, ...patch } })),
  startRender: () => set({ isRendering: true, renderProgress: 0 }),
  setRenderProgress: (n) => set({ renderProgress: n }),
  finishRender: () => set({ isRendering: false, renderProgress: 100 }),
  reset: () =>
    set({
      currentStep: 1,
      selectedPersonaId: null,
      script: "",
      voice: { speed: 1.0, pitch: 0, emotion: "平静" },
      renderProgress: 0,
      isRendering: false,
    }),
}));

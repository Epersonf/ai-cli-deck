import { create } from 'zustand';

export interface SecretRequest {
  sessionId: string;
  requestId: string;
  prompt: string;
  destination: string;
  details?: string | undefined;
  expiresAt: number;
}

interface SecretRequestState {
  requests: SecretRequest[];
  receive(request: SecretRequest): void;
  clear(requestId: string): void;
}

export const useSecretRequest = create<SecretRequestState>()((set) => ({
  requests: [],
  receive: (request) =>
    set((state) => ({
      requests: state.requests.some((item) => item.requestId === request.requestId)
        ? state.requests
        : [...state.requests, request],
    })),
  clear: (requestId) =>
    set((state) => ({
      requests: state.requests.filter((request) => request.requestId !== requestId),
    })),
}));

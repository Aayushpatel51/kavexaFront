// nextjs/lib/services/test-generator.service.ts

import { apiClient, apiClientById } from '../api-client';

export interface TestGeneratorResponse {
  data: any; // replace with proper type
  success: boolean;
  message?: string;
}

export interface GenerateTestRequest {
  // define fields based on your API  
  url: string;
  testContext: string;
  browser: any;
  credentials: any;
}

export const TestGeneratorService = {
  get: (): Promise<TestGeneratorResponse> =>
    apiClient<TestGeneratorResponse>('/test-generator/test-report', {
      method: 'GET',
    }),

  getChatHistory: (): Promise<TestGeneratorResponse> =>
    apiClient<TestGeneratorResponse>('/test-generator/chat-history', {
      method: 'GET',
    }),

  generateAndRun: (
    payload: GenerateTestRequest
  ): Promise<TestGeneratorResponse> =>
    apiClient<TestGeneratorResponse>('/test-generator/generate-and-run', {
      method: 'POST',
      body: payload,
    }),

  downloadTestReport: (id: string): Promise<Blob> =>
    apiClientById<Blob>('/test-generator', id, {
      responseType: 'blob',
    }),
};
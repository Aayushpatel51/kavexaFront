'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { TestGeneratorService } from '../services/test-generator.service';
import { queryKeys } from '../query-keys';

export const useTestGenerator = () => {
  return useQuery({
    queryKey: queryKeys.testGenerator.home,
    queryFn: TestGeneratorService.get,
  });
};

export const useChatHistory = () => {
  return useQuery({
    queryKey: queryKeys.testGenerator,
    queryFn: TestGeneratorService.getChatHistory,
  });
};

export const useGenerateAndRunTest = () => {
  return useMutation({
    mutationFn: TestGeneratorService.generateAndRun,
  });
};

export const useDownloadTestReport = () => {
  return useMutation({
    queryKey: queryKeys.testGenerator.chat,
    mutationFn: (id: string) => TestGeneratorService.downloadTestReport(id),
  });
};
import { api } from '@/lib/axios';

export const importApi = {
  importBatch: async (files: File[]): Promise<void> => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    await api.post('/v1/hands/import/batch', formData);
  },
};

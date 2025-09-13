import { TKeysWithAny } from '../types/common';

export const getPageSizeAndSkipRecord = (
  query: TKeysWithAny
): { page: number; pageSize: number; skipRecord: number } => {
  const pageSize: number = parseInt(query.pageSize as string, 10) || 10;
  const page: number = parseInt(query.page as string, 10) ?? 1;
  const skipRecord = (page - 1) * pageSize;
  return { page, pageSize, skipRecord };
};

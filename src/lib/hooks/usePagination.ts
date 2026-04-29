import { useMemo, useState } from 'react';

export function usePagination<T>(items: T[], size = 10) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / size));

  const data = useMemo(() => {
    const start = (page - 1) * size;
    return items.slice(start, start + size);
  }, [items, page, size]);

  return { page, setPage, totalPages, data };
}

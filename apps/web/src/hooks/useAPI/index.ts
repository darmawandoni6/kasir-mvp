/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useMemo, useState } from 'react';

import { toast } from 'sonner';

interface Props<T, Args extends any[] = []> {
  asyncFn: AsyncFunction<T, Args>;
  defaultState?: T;
  showError?: boolean;
  loadingPage?: boolean;
}

const useAPI = <T, Args extends any[] = []>({
  asyncFn,
  defaultState,
  showError,
  loadingPage = false,
}: Props<T, Args>) => {
  const [data, setData] = useState<T>(defaultState as T);
  const [isLoading, setIsLoading] = useState(loadingPage);
  const [error, setError] = useState('');

  const fetchData = useCallback(async (...args: Args) => {
    try {
      setIsLoading(true);
      setError('');

      const res = await asyncFn(...args);

      setData(res);

      return res;
    } catch (error) {
      const message = (error as Error).message;
      setError(message);

      if (showError) toast.error(message, { position: 'bottom-center' });

      return Promise.reject(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toastMessage = (message: string, type: 'success' | 'error' = 'success') => {
    if (type === 'error') {
      return toast.error(message, { position: 'bottom-center' });
    }

    toast.success(message, { position: 'bottom-center' });
    return;
  };

  const actions = useMemo(() => ({ fetchData, toastMessage }), [fetchData]);

  return [{ data, isLoading, error }, actions] as const;
};

export default useAPI;

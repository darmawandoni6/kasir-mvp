import { useCallback } from 'react';

import useAPI from '@hooks/useAPI';
import { useStore } from '@libs/zustand';
import type { UserSchema } from '@repo/utils/schema';
import { StoreAPI } from '@services/store/api';

const useProfile = (loadingPage: boolean = false) => {
  const [state, action] = useAPI({ asyncFn: StoreAPI.getData, loadingPage });

  const setData = useStore(state => state.setData);

  const fetchData = useCallback(async (isRefresh: boolean = false) => {
    if (!isRefresh) return;

    const res = await action.fetchData();
    setData({ key: 'store', value: res });
  }, []);

  const onUpdate = useCallback((value: UserSchema) => {
    setData({ key: 'store', value });
  }, []);
  return { ...state, fetchData, onUpdate };
};

export default useProfile;

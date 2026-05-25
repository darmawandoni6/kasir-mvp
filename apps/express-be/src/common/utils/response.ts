import type { Response } from 'express';

import type { ApiResponse } from '@type/all';

export const ResponsesAPI = {
  success<T, M>(
    response: Response,
    opt: Pick<ApiResponse<T, M>, 'message'> & {
      data?: T;
      status?: number;
      meta?: M;
    },
  ) {
    const status = opt.status ?? 200;

    const json: ApiResponse<T, M> = {
      success: true,
      data: opt.data ?? null,
      message: opt.message ?? 'Success',
      meta: opt.meta,
    };
    response.status(status).json(json);
  },

  error<T, M>(response: Response, opt: Pick<ApiResponse<T, M>, 'message' | 'meta'> & { status?: number }) {
    const status = opt.status ?? 400;

    const json: ApiResponse<T, M> = {
      success: false,
      data: null,
      message: opt.message ?? 'Something Wrong',
      meta: opt.meta,
    };

    if (process.env.NODE_ENV === 'development') {
      json.meta = opt.meta;
    }

    response.status(status).json(json);
  },
};

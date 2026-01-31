import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { errorInterceptor } from './interceptors/error.interceptor';
import { httpCacheInterceptor } from './interceptors/http-cache.interceptor';

export const CORE_PROVIDERS = provideHttpClient(
  withInterceptors([
    httpCacheInterceptor,
    errorInterceptor
  ])
);

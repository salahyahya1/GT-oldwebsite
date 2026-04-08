import { APP_INITIALIZER, ApplicationConfig, inject, PLATFORM_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  provideTranslateService,
  TranslateService,
} from '@ngx-translate/core';
import {
  provideTranslateHttpLoader,
} from '@ngx-translate/http-loader';
import { firstValueFrom, of } from 'rxjs';

export function initI18n(t: TranslateService) {
  const platformId = inject(PLATFORM_ID);
  return () => {
    t.setDefaultLang('gridSetting');
    if (!isPlatformBrowser(platformId)) return of(null);
    return firstValueFrom(t.use('gridSetting')).catch(() => null);
  };
}
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideTranslateService({
      loader: provideTranslateHttpLoader({ prefix: '/i18n/', suffix: '.json' }),
    }),
    { provide: APP_INITIALIZER, useFactory: initI18n, deps: [TranslateService], multi: true },
  ]
};

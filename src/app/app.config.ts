import { APP_INITIALIZER, ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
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
import { firstValueFrom } from 'rxjs';
export function initI18n(t: TranslateService) {
  return () => {
    t.setDefaultLang('gridSetting');
    return firstValueFrom(t.use('gridSetting'));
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

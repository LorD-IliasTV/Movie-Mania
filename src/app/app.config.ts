import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideIcons } from '@ng-icons/core';
import {
  heroHome, heroMagnifyingGlass, heroHeart, heroScale,
  heroFire, heroClock, heroFilm, heroStar, heroTrash,
  heroArrowLeft, heroArrowRight, heroChevronLeft, heroChevronRight,
  heroBars3, heroXMark, heroPlayCircle, heroSparkles,
  heroEye, heroPlus, heroCheck, heroChevronDown
} from '@ng-icons/heroicons/outline';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideIcons({
      heroHome, heroMagnifyingGlass, heroHeart, heroScale,
      heroFire, heroClock, heroFilm, heroStar, heroTrash,
      heroArrowLeft, heroArrowRight, heroChevronLeft, heroChevronRight,
      heroBars3, heroXMark, heroPlayCircle, heroSparkles,
      heroEye, heroPlus, heroCheck, heroChevronDown
    })
  ]
};

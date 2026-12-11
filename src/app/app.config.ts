import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { DetailsService } from './details/details.service';
import { DetailsStub } from './details/details.stub';
import { LocationsService } from './locations/locations.service';
import { LocationsStub } from './locations/locations.stub';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: LocationsService, useClass: LocationsStub },
    { provide: DetailsService, useClass: DetailsStub },
  ]
};

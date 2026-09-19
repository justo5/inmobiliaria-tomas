import { Routes } from '@angular/router';
import { SITE } from './core/site.config';

const title = (page: string) => `${page} | ${SITE.fullName}`;

export const routes: Routes = [
  { path: '', title: SITE.fullName, loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  {
    path: 'ventas',
    title: title('Propiedades en venta'),
    data: { scope: 'venta' },
    loadComponent: () => import('./pages/listing/listing').then((m) => m.Listing),
  },
  {
    path: 'alquileres',
    title: title('Alquileres'),
    data: { scope: 'alquiler' },
    loadComponent: () => import('./pages/listing/listing').then((m) => m.Listing),
  },
  {
    path: 'propiedad/:id',
    title: title('Propiedad'),
    loadComponent: () => import('./pages/property-detail/property-detail').then((m) => m.PropertyDetail),
  },
  { path: 'mapa', title: title('Mapa'), loadComponent: () => import('./pages/map/map').then((m) => m.MapPage) },
  { path: 'tasacion', title: title('Tasación'), loadComponent: () => import('./pages/valuation/valuation').then((m) => m.Valuation) },
  { path: 'nosotros', title: title('Nosotros'), loadComponent: () => import('./pages/about/about').then((m) => m.About) },
  { path: 'contacto', title: title('Contacto'), loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
  { path: '**', redirectTo: '' },
];

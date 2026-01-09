import {RenderMode, ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'details/:id',
    renderMode: RenderMode.Server // <-- Esto evita que el build busque los IDs
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
 // {
//    path: 'authGuard',  // This renders the "/" route on the client (CSR)
//    renderMode: RenderMode.Client,
//   },
];

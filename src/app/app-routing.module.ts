import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./pages/home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'about',
    loadChildren: () => import('./pages/about/about.module').then((m) => m.AboutModule),
  },
  {
    path: 'services',
    loadChildren: () => import('./pages/services/services.module').then((m) => m.ServicesModule),
  },
  {
    path: 'industries',
    loadChildren: () => import('./pages/industries/industries.module').then((m) => m.IndustriesModule),
  },
  {
    path: 'why-choose-us',
    loadChildren: () =>
      import('./pages/why-choose-us/why-choose-us.module').then((m) => m.WhyChooseUsModule),
  },
  {
    path: 'contact',
    loadChildren: () => import('./pages/contact/contact.module').then((m) => m.ContactModule),
  },
  {
    path: 'profile',
    loadChildren: () => import('./pages/profile/profile.module').then((m) => m.ProfileModule),
  },
  {
    path: '**',
    loadChildren: () => import('./pages/not-found/not-found.module').then((m) => m.NotFoundModule),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled',
      scrollOffset: [0, 90],
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

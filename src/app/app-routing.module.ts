import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from './guard/auth.guard';
import { LandingGuard } from './guard/landing.guard';

const routes: Routes = [
  {
    path: "",
    loadChildren: () =>
      import("./landing/landing.module").then(m => m.LandingModule),
    data: {
      from: 'beforeLogin'
    },
    canActivate: [LandingGuard]
  },
  {
    path: "",
    loadChildren: () =>
      import("./password/password.module").then(m => m.PasswordModule),
  },
  {
    path: "fastcode",
    loadChildren: () =>
      import("./components/components.module").then(m => m.ComponentsModule),
    data: {
      from: 'afterLogin'
    },
    canActivate: [AuthGuard]
  },
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

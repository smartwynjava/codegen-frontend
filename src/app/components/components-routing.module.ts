import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AppComponent } from './wizard/app.component';
import { AuthGuard } from '../guard/auth.guard'

import { GitComponent } from './wizard/git/git.component';
import { CallbackComponent } from './wizard/git/callback/callback.component';
import { WorkspaceDetailsComponent, WorkspaceListComponent, WorkspaceNewComponent } from './workspace';
import { UserDetailsComponent, UserListComponent, UserNewComponent } from './user';
import { RoleDetailsComponent, RoleListComponent, RoleNewComponent } from './role';
import { UserroleDetailsComponent, UserroleListComponent, UserroleNewComponent } from './userrole';
import { UserpermissionDetailsComponent, UserpermissionListComponent, UserpermissionNewComponent } from './userpermission';
import { PermissionDetailsComponent, PermissionListComponent, PermissionNewComponent } from './permission';
import { RolepermissionDetailsComponent, RolepermissionListComponent, RolepermissionNewComponent } from './rolepermission';
import { CanDeactivateGuard } from 'projects/fast-code-core/src/public_api';
import { UpdateProfileComponent } from './user/update-profile/update-profile.component';
import { EditApplicationComponent } from './application/edit-application/edit-application.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'create-app/:workspaceId', component: AppComponent, canActivate: [AuthGuard] },
  { path: 'edit-app/:id', component: EditApplicationComponent, canActivate: [AuthGuard] },
  { path: 'workspaces', component: WorkspaceListComponent, canActivate: [AuthGuard] },
  { path: 'workspaces/new', component: WorkspaceNewComponent, canActivate: [AuthGuard] },
  { path: 'workspaces/:id', component: WorkspaceDetailsComponent, canActivate: [AuthGuard] },
  { path: 'rolepermission', component: RolepermissionListComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'rolepermission/new', component: RolepermissionNewComponent, canActivate: [AuthGuard] },
  { path: 'rolepermission/:id', component: RolepermissionDetailsComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'role', component: RoleListComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'role/new', component: RoleNewComponent, canActivate: [AuthGuard] },
  { path: 'role/:id', component: RoleDetailsComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'userpermission', component: UserpermissionListComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'userpermission/new', component: UserpermissionNewComponent, canActivate: [AuthGuard] },
  { path: 'userpermission/:id', component: UserpermissionDetailsComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'permission', component: PermissionListComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'permission/new', component: PermissionNewComponent, canActivate: [AuthGuard] },
  { path: 'permission/:id', component: PermissionDetailsComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'userrole', component: UserroleListComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'userrole/new', component: UserroleNewComponent, canActivate: [AuthGuard] },
  { path: 'userrole/:id', component: UserroleDetailsComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'user', component: UserListComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'user/new', component: UserNewComponent, canActivate: [AuthGuard] },
  { path: 'user/:id', component: UserDetailsComponent, canDeactivate: [CanDeactivateGuard], canActivate: [AuthGuard] },
  { path: 'update-profile', component: UpdateProfileComponent, canActivate: [AuthGuard], canDeactivate: [CanDeactivateGuard] },

  {
    path: ':provider/callback',
    component: CallbackComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Git provider configuration'
    },
    canActivate: [AuthGuard]
  },
  {
    path: 'git',
    component: GitComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Git configuration'
    },
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComponentsRoutingModule { }

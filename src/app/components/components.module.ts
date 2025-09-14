import { NgModule, CUSTOM_ELEMENTS_SCHEMA, APP_INITIALIZER } from "@angular/core";
import { ComponentsRoutingModule } from "./components-routing.module";
import { CommonModule } from "@angular/common";
import { MaterialModule } from "../angularMaterial/material.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgxSmoothDnDModule } from "ngx-smooth-dnd";
import { OutputData } from '../../assets/outputFileData';
import { EndPoints } from '../provider/endPoints';

import { HomeComponent } from "./home/home.component";
import { HeaderComponent } from "./header/header.component";

//wizard
import { AppComponent } from './wizard/app.component';
import { HttpService } from './wizard/http.service';
import { SteponeComponent } from './wizard/stepone/stepone.component';
import { SteptwoComponent } from './wizard/steptwo/steptwo.component';
import { StepthreeComponent } from './wizard/stepthree/stepthree.component';
import { TablesandcolumnsService } from './wizard/tablesandcolumns.service';
import { StepfourComponent } from './wizard/stepfour/stepfour.component';

import { GitComponent } from './wizard/git/git.component';
import { CallbackComponent } from './wizard/git/callback/callback.component';
import { JhiGitProviderAlertComponent, JhiGitProviderComponent } from './wizard/git-provider/git-provider.component';
import { StepzeroComponent } from './wizard/stepzero/stepzero.component';
import { ConfirmDialogComponent, FastCodeCoreModule } from 'projects/fast-code-core/src/public_api';
import { environment } from 'src/environments/environment';
import { WorkspaceDetailsComponent, WorkspaceListComponent, WorkspaceNewComponent} from './workspace';
import { ApplicationComponent } from './application/application.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { UserDetailsComponent, UserListComponent, UserNewComponent } from './user';
import { RoleDetailsComponent, RoleListComponent, RoleNewComponent } from './role';
import { UserroleDetailsComponent, UserroleListComponent, UserroleNewComponent } from './userrole';
import { UserpermissionDetailsComponent, UserpermissionListComponent, UserpermissionNewComponent } from './userpermission';
import { PermissionDetailsComponent, PermissionListComponent, PermissionNewComponent } from './permission';
import { RolepermissionDetailsComponent, RolepermissionListComponent, RolepermissionNewComponent } from './rolepermission';
import { SelectFrontendEntitiesComponent } from './wizard/select-frontend-entities/select-frontend-entities.component';
import { UpdateProfileComponent } from './user/update-profile/update-profile.component';
import { EditApplicationComponent } from './application/edit-application/edit-application.component';
import { SelectFrontendFieldsComponent } from './wizard/select-frontend-fields/select-frontend-fields.component';
import { HelpDir, IconComponent } from './wizard/help.directive';
import { SelectDefaultSortFieldComponent } from './wizard/select-default-sort-field/select-default-sort-field.component';
import { ConflictDialogComponent } from './wizard/conflict-dialog/conflict-dialog.component';
import { AuthenticationInfoComponent } from './wizard/authentication-info/authentication-info.component';
import { DbIssuesDetailsComponent } from './wizard/db-issues-details/db-issues-details.component';
import { SelectDeletedEntitiesComponent } from './wizard/select-deleted-entities/select-deleted-entities.component';
import { ByteArrayMapComponent } from './wizard/byte-array-map/byte-array-map.component';
import { PreviewComponent } from './wizard/select-frontend-fields/preview/preview.component';
import { FieldOrderingComponent } from './wizard/field-ordering/field-ordering.component';
import { DragDropModule } from "@angular/cdk/drag-drop";
import { FieldsForFrontendComponent } from './wizard/fields-for-frontend/fields-for-frontend.component';
import { SelectPrimaryKeysComponent } from './wizard/select-primary-keys/select-primary-keys.component';
import { SelectEntityComponent } from './wizard/select-entity/select-entity.component';
// import { GitConfigurationService } from '../core/git/git-configuration.service';

// export function setupGitConfiguration(gitConfigurationService: GitConfigurationService) {
//   return () => gitConfigurationService.setupGitConfiguration();
// }

@NgModule({
  declarations: [
    HomeComponent,
    HeaderComponent,

    AppComponent,
    SteponeComponent,
    SteptwoComponent,
    StepthreeComponent,
    StepfourComponent,
    GitComponent,
    CallbackComponent,
    JhiGitProviderAlertComponent,
    JhiGitProviderComponent,
    StepzeroComponent,
    WorkspaceDetailsComponent,
    WorkspaceListComponent,
    WorkspaceNewComponent,
    ApplicationComponent,
    UserDetailsComponent, UserListComponent, UserNewComponent,
    RoleDetailsComponent, RoleListComponent, RoleNewComponent,
    UserpermissionDetailsComponent, UserpermissionListComponent, UserpermissionNewComponent,
    PermissionDetailsComponent, PermissionListComponent, PermissionNewComponent,
    RolepermissionDetailsComponent, RolepermissionListComponent, RolepermissionNewComponent,
    UserroleDetailsComponent, UserroleListComponent, UserroleNewComponent,
    SelectFrontendEntitiesComponent,
    UpdateProfileComponent,
    EditApplicationComponent,
    SelectFrontendFieldsComponent,
    SelectDefaultSortFieldComponent,
    HelpDir,
    IconComponent,
    ConflictDialogComponent,
    AuthenticationInfoComponent,
    DbIssuesDetailsComponent,
    SelectDeletedEntitiesComponent,
    ByteArrayMapComponent,
    PreviewComponent,
    FieldOrderingComponent,
    FieldsForFrontendComponent,
    SelectPrimaryKeysComponent,
    SelectEntityComponent
  ],
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule,
    NgxSmoothDnDModule,
    FlexLayoutModule,
    DragDropModule,
    FastCodeCoreModule.forRoot({
      apiUrl: environment.apiUrl
    }),
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  entryComponents: [
    IconComponent,
    ConflictDialogComponent,
    DbIssuesDetailsComponent,
    PreviewComponent,
    FieldOrderingComponent
  ],
  providers: [OutputData, EndPoints, HttpService, TablesandcolumnsService]
})
export class ComponentsModule {}

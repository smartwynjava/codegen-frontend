import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { interval, Subscription } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';
import { CoderService } from '../components/wizard/git/services/coder.service';
import { AuthenticationService } from '../core/authentication.service';
import { GlobalPermissionService } from '../core/global-permission.service';

export enum Ide {
  Vscode = 'vscode',
  Intellij = 'intellij',
  Eclipse = 'eclipse',
  Terminal = 'terminal',
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  hasGitConfigPermission: Boolean = false;
  hasUserReadPermission: Boolean = false;
  hasRoleReadPermission: Boolean = false;
  hasPermissionReadPermission: Boolean = false;
  hasUserroleReadPermission: Boolean = false;
  hasUserpermissionReadPermission: Boolean = false;
  hasRolepermissionReadPermission: Boolean = false;
  username;
  workspaceId;

  ide = Ide;
  constructor(
    private router: Router,
    public authenticationService: AuthenticationService,
    private globalPermissionService: GlobalPermissionService,
    private coderService: CoderService,
    private httpService: HttpClient,

  ) { }

  ngOnInit() {
    if (this.authenticationService.decodeToken()) {
      this.username = this.authenticationService.decodeToken().sub;
    }
    this.setPermissions();
    this.authenticationService.permissionsChange.subscribe(() => {
      this.username = this.authenticationService.decodeToken().sub;
      this.setPermissions();
    });

    this.authenticationService.authChange.subscribe(res => {
      this.username = this.authenticationService.decodeToken().sub;
    });
  }

  setPermissions() {
    this.hasGitConfigPermission = this.globalPermissionService.hasPermission('CONFIGURE_GIT');
    this.hasUserReadPermission = this.globalPermissionService.hasPermissionOnEntity('User', 'READ');
    this.hasRoleReadPermission = this.globalPermissionService.hasPermissionOnEntity('Role', 'READ');
    this.hasPermissionReadPermission = this.globalPermissionService.hasPermissionOnEntity('Permission', 'READ');
    this.hasUserroleReadPermission = this.globalPermissionService.hasPermissionOnEntity('Userrole', 'READ');
    this.hasUserpermissionReadPermission = this.globalPermissionService.hasPermissionOnEntity('Userpermission', 'READ');
    this.hasRolepermissionReadPermission = this.globalPermissionService.hasPermissionOnEntity('Rolepermission', 'READ');
  }

  logout() {
    this.authenticationService.logout();
  }

  // goToLink(ide: Ide){
  //   if(!this.workspaceId) {
  //     this.coderService.getWorkspaceId().subscribe(res => {
  //       this.workspaceId = res.workspaceId;
  //     });
  //   } else {
  //     window.open(ide, "_blank");
  //   }
  // }
  
  buildCoderWorkspacePolling: Subscription;
  loadingIde = false;
  goToLink(ide: Ide) {
    this.loadingIde = true;
    this.buildCoderWorkspacePolling = interval(3000)
      .pipe(
        startWith(0),
        switchMap(() => this.coderService.getWorkspace().pipe())
      ).subscribe((res) => {
        if(!res.updating) {
          if(res.latest_stat.container_status === "OFF") {
            this.coderService.buildWorkspace().subscribe(res => {});
          } else {
            this.loadingIde = false;
            this.buildCoderWorkspacePolling.unsubscribe();
            window.open(this.getUrl(ide, res.id), "_blank");
          }
        }
      });
  }

  getUrl(ide: Ide, workspaceId: string) {
    const coderUrls =  {
      vscode: `https://coder.getfastcode.com/app/code?workspaceId=${workspaceId}`,
      intellij: `https://coder.getfastcode.com/proxy/workspaces/${workspaceId}/ide/intellij-community/`,
      eclipse: `https://www.google.com/`,
      terminal: `https://coder.getfastcode.com/app/terminal?workspaceId=${workspaceId}`,
    };

    return coderUrls[ide];
  }
}

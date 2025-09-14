/**
 * Copyright 2017-2020 the original author or authors from the JHipster Online project.
 *
 * This file is part of the JHipster Online project, see https://github.com/jhipster/jhipster-online
 * for more information.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing; software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { Component, OnInit } from '@angular/core';
import { coderOrgConfig } from './coderOrgConfig';

import { GitConfigurationService } from 'src/app/core/git/git-configuration.service';
import { GitConfigurationModel } from 'src/app/core/git/git-configuration.model';
import { Router } from '@angular/router';
import { RouterExtService } from 'src/app/RouterExtService.service';
import { GitProviderService } from 'src/app/core/git/git-provider.service';
import { FormGroup,FormControl } from '@angular/forms';
import { CoderWorkspaceConfigService } from './services/coder-workspace-config.service';
import { CoderOrganiztionConfigService } from './services/coder-organization-config.service';
import { coderWorkspaceConfig } from './coderWorkspaceConfig';
import { GlobalPermissionService } from 'src/app/core/global-permission.service';
import { CoderService } from './services/coder.service';
@Component({
    selector: 'jhi-github',
    templateUrl: './git.component.html',
    styleUrls: ['git.scss']
})
export class GitComponent implements OnInit {
    gitConfig: GitConfigurationModel;
    coderOrg: coderOrgConfig;
    coderWorkspace: coderWorkspaceConfig;
    githubConfigured = false;
    gitlabConfigured = false;
    coderOrganizationConfigForm = new FormGroup({
        autoOffThreshold: new FormControl(),   
        cpuProvisioningRate: new FormControl(),   
        memoryProvisioningRate: new FormControl(),   
        description: new FormControl(''),   
    });

    coderWorkspaceConfigForm = new FormGroup({
        cpuCores: new FormControl(),   
        diskGb: new FormControl(),   
        gpus: new FormControl(),   
        memoryGb: new FormControl(),   
        useContainerVm: new FormControl(),   
        autostartEnabled: new FormControl(),   
        tenantId: new FormControl(),   
    });

    canUpdateOrganizationConfig = false;
    canReadOrganizationConfig = false;

    canUpdateWorkspaceConfig = false;
    canReadWorkspaceConfig = false;

    constructor(
        private gitConfigurationService: GitConfigurationService,
        private router: Router,
        private routerExtService: RouterExtService,
        private gitProviderService: GitProviderService,
        public coderWorkspaceConfigService: CoderWorkspaceConfigService,
        public coderOrganiztionConfigService: CoderOrganiztionConfigService,
        private globalPermissionService: GlobalPermissionService,
        private coderService: CoderService,
    ) {}

    ngOnInit() {
        this.gitConfig = this.gitConfigurationService.gitConfig;
        this.gitlabConfigured = this.gitConfig.gitlabConfigured;
        this.githubConfigured = this.gitConfig.githubConfigured;
        this.gitConfigurationService.sharedData.subscribe(gitConfig => {
            this.gitlabConfigured = gitConfig.gitlabConfigured;
            this.githubConfigured = gitConfig.githubConfigured;
        });

        this.gitConfig.availableGitProviders.forEach(provider => {
            this.gitConfigurationService.gitProviderService.getCompanies(provider.toLowerCase()).subscribe(companies => {
                if (companies.length === 0) {
                    this.gitConfigurationService.gitProviderService.refreshGitProvider(provider);
                }
            });
        });
        // this.coderOrganiztionConfigService.getConfig().subscribe(res => {
        //     if(res) {
        //         this.coderOrganizationConfigForm.patchValue(res);
        //     }
        // })
       
        // this.coderWorkspaceConfigService.getConfig().subscribe(res => {
        //     if(res) {
        //         this.coderWorkspaceConfigForm.patchValue(res);
        //     }
        // });

        this.canUpdateOrganizationConfig = this.globalPermissionService.hasPermissionOnEntity('CODERORGANIZATIONCONFIGURATION', 'UPDATE');
        this.canReadOrganizationConfig = this.globalPermissionService.hasPermissionOnEntity('CODERORGANIZATIONCONFIGURATION', 'READ');
        
        this.canUpdateWorkspaceConfig = this.globalPermissionService.hasPermissionOnEntity('CODERWORKSPACECONFIGURATION', 'UPDATE');
        this.canReadWorkspaceConfig = this.globalPermissionService.hasPermissionOnEntity('CODERWORKSPACECONFIGURATION', 'READ');
    }

    back(){
        let url = decodeURI(this.routerExtService.getPreviousUrl()).split('?')[0];
        let params = {};
        if(url.includes("/fastcode/create-app/")){
            params = {
                queryParams: {redirected: 'gitConfig'}
            };
        }
        this.router.navigate([url], params);
    }

    removeGitAccount(provider: string){
        this.gitProviderService.removeGitConfig(provider).subscribe(res => {
            this.gitConfigurationService.setupGitConfiguration().then(res => {
                console.log(res);
            });
        });
    }

    saveCoderOrganizationConfig(){
        this.coderOrganiztionConfigService.update(this.coderOrganizationConfigForm.value).subscribe(res => {
            console.log(res);
        });
    }

    saveCoderWorkspaceConfig(){
        this.coderWorkspaceConfigService.update(this.coderWorkspaceConfigForm.value).subscribe(res => {
            console.log(res);
        });
    }

    getWorkspaceId() {
        this.coderService.getWorkspaceId().subscribe(res => {
            console.log(res);
        })
    }

    buildWorkspace() {
        this.coderService.buildWorkspace().subscribe(res => {
            console.log(res);
        })
    }

}

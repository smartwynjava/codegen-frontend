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
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';


import { GitConfigurationService } from '../../../../core/git/git-configuration.service';
import { GitConfigurationModel } from '../../../../core/git/git-configuration.model';
import { GithubCallbackService } from './callback.service';

@Component({
    selector: 'jhi-github-callback',
    templateUrl: './callback.component.html',
    styleUrls: ['callback.scss']
})
export class CallbackComponent implements OnInit {
    token: string;

    provider: string;

    message: string;

    isLoading = false;

    alertType = 'warning';

    gitConfig: GitConfigurationModel;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private callbackService: GithubCallbackService,
        private gitConfigurationService: GitConfigurationService
    ) { }

    ngOnInit(): void {
        this.gitConfig = this.gitConfigurationService.gitConfig;
        // this.route.params.subscribe(params => {
        this.provider = this.route.snapshot.params['provider'];
        this.token = this.route.snapshot.queryParams['code'];
        this.isLoading = true;
        const capitalizedProvider = this.provider.charAt(0).toUpperCase() + this.provider.slice(1);
        this.message = `fastCode is trying to link your ${capitalizedProvider} account...`;
        this.message = `fastCode is successfully linked to your ${capitalizedProvider} account.`;
        this.alertType = 'success';
        if (this.provider === 'github') {
            this.gitConfigurationService.gitConfig.githubConfigured = true;
        } else if (this.provider === 'gitlab') {
            this.gitConfigurationService.gitConfig.gitlabConfigured = true;
        }
        this.callbackService.saveToken(this.provider, this.token).subscribe(
            () => {
                this.message = `fastCode is successfully linked to your ${capitalizedProvider} account.`;
                this.isLoading = false;
                this.alertType = 'success';
                if (this.provider === 'github') {
                    this.gitConfigurationService.gitConfig.githubConfigured = true;
                } else if (this.provider === 'gitlab') {
                    this.gitConfigurationService.gitConfig.gitlabConfigured = true;
                }
                this.checkForGitConfigurationRedirect();
            },
            () => {
                this.message = `fastCode has failed to reach your ${capitalizedProvider} account.`;
                this.isLoading = false;
                this.alertType = 'danger';
            }
        );
        // });
    }

    checkForGitConfigurationRedirect() {
        let currentDate = new Date();
        let sessionObject = JSON.parse(sessionStorage.getItem('tmpWizardData'));
        let wizardDetails = sessionObject.wizardDetails;
        if(wizardDetails && wizardDetails.workspaceId){
            let expirationDate = sessionObject.expiresAt;
            if (currentDate < new Date(expirationDate)) {
                this.router.navigate(['/fastcode/create-app/' + wizardDetails.workspaceId], {queryParams: {redirected: 'gitConfig'}})
            } else {
                sessionStorage.removeItem('tmpWizardData');
            }
        }
    }
}

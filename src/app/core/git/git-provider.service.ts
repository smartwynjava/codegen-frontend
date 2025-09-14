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
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

import { GitCompanyModel } from './git-company.model';

@Injectable({ providedIn: 'root' })
export class GitProviderService {
    apiUrl = environment.apiUrl;
    constructor(private http: HttpClient) {}

    saveGitOAuthToken(provider: string, token: string): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/git/${provider}/save-token`, token);
    }

    refreshGitProvider(provider: string): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/git/${provider}/refresh`, '');
    }

    getCompanies(provider: string): Observable<GitCompanyModel[]> {
        return this.http.get<GitCompanyModel[]>(`${this.apiUrl}/git/${provider}/companies`);
    }

    getProjects(provider: string, companyName: string): Observable<string[]> {
        return this.http.get<string[]>(`${this.apiUrl}/git/${provider}/companies/${companyName}/projects`);
    }

    getGitConfig(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/git/config`);
    }

    removeGitConfig(provider: string): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/git/${provider}/removeConfig`);
    }

}

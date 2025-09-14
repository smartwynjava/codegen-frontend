import { ServiceService } from './service.service';
import { Injectable } from '@angular/core';
@Injectable()
export class EndPoints {

  constructor(
    private service: ServiceService
  ) {

  }
  endPointObj = {
    createPage: 'page',
    signup: 'signup',
    login: 'login',
    createProject: 'project',
    getProjectList: 'apps/',
    deleteProject: 'apps/',
    getProjectDetail: 'project/details/'
  };
  
}

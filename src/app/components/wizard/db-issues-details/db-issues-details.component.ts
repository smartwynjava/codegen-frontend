import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-db-issues-details',
  templateUrl: './db-issues-details.component.html',
  styleUrls: ['./db-issues-details.component.scss']
})
export class DbIssuesDetailsComponent {

  @Input() dbIssues: any = {};
  @Output() hideDbIssue = new EventEmitter();
  constructor() { }

  back() {
    this.hideDbIssue.emit();
  }

}

import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-conflict-dialog',
  templateUrl: './conflict-dialog.component.html',
  styleUrls: ['./conflict-dialog.component.scss']
})
export class ConflictDialogComponent implements OnInit {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ConflictDialogComponent>,
    public translate: TranslateService,
  ) { }

  public confirmMessage: string;
  public title: string;
  public action: string;

  ngOnInit() {
    // this.setData();
    this.title = "Commit Merge Conflicts";

  }

  /**
   * sets dialog title, message and
   * action texts.
   */
  // setData() {
  //   if (this.data.confirmationType == "delete") {
  //     this.confirmMessage = this.translate.instant('CONFIRM-DIALOG.DELETE.MESSAGE');
  //     this.title = this.translate.instant('CONFIRM-DIALOG.DELETE.TITLE');
  //     this.action = this.translate.instant('FASTCODE-CORE-GENERAL.ACTIONS.DELETE');
  //   }
  //   else {
  //     this.confirmMessage = this.data.message ? this.data.message : this.translate.instant('CONFIRM-DIALOG.MESSAGE');
  //     this.title = this.data.title ? this.data.title : this.translate.instant('CONFIRM-DIALOG.TITLE');
  //     this.action = this.data.action ? this.data.action : this.translate.instant('FASTCODE-CORE-GENERAL.ACTIONS.CONFIRM');
  //   }
  // }
}

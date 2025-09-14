import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-preview',
  templateUrl: './preview.component.html',
  styleUrls: ['./preview.component.scss']
})
export class PreviewComponent implements OnInit {
  public dummyData=[];
  public dataSource;
  displayedColumns;
  columns;
  
  constructor(@Inject(MAT_DIALOG_DATA) public columnData: any) { }
  
  ngOnInit() {
    this.columns = this.columnData.map(field => field.fieldName);
    this.displayedColumns = [...this.columns,'actions'];
    this.createDummyData();
  }
  
  createDummyData() {
    for (let i = 0; i < 5; i++){
      let obj = {};
      for (let key of this.columnData) {
        
        if (key.fieldType == "Number")
        {
          obj[key.column] = 100 + (i + 1);
        } else if (key.fieldType == "String")
        {
          obj[key.column] = 'str' + (i + 1);
        } else if (key.fieldType == "Array")
        {
          obj[key.column] = [(i + 1),(i+2),(i+3)];
        }
        else if (key.fieldType == "Boolean")
        {
          obj[key.column] = "true/false "+i;
        }
      }
      this.dummyData.push(obj);
    }
    
  }
}

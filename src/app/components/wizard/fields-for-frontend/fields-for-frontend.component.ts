
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, OnInit} from '@angular/core';
import { listColumnType } from 'projects/fast-code-core/src/public_api';

@Component({
  selector: 'app-fields-for-frontend',
  templateUrl: './fields-for-frontend.component.html',
  styleUrls: ['./fields-for-frontend.component.scss']
})
export class FieldsForFrontendComponent implements OnInit {
  order=[];
  order2=[];
  order3 : Object;
  showw() {
    console.log(this.order3);
  }
  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.order[this.currTable], event.previousIndex, event.currentIndex);
    this.setOrder();
  }
  drop2(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.order2[this.currTable], event.previousIndex, event.currentIndex);
    this.setOrder();
  }
  setOrder() {
    var obj = {};
    let dis = this.currTable;

    obj[dis] = [];
    
   this.tableData[dis].forEach((i, index) => {
     
     this.tableData2[dis].forEach((j: any, index2: number) => {
        if (i.columnName == j.columnName) {
          obj[dis].push({ "fieldName": i.columnName,"display":i.inList,"create_update":j.inCreate,"listOrder":this.check('display',i.columnName), "createOrder":this.check('create',j.columnName)});
        }
      });
    });

    this.order3[dis] = obj[dis];
    
  }

  tableData = {
    "T1": [
        {
        "columnName": "f1",
        "type":listColumnType.Number,
        "isMandatory": true,
          "inList": false	
        } ,
        {
          "columnName": "f2",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inList": true		
          }],
      "T2": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
          "inList": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inList": true		
            }],
      "T3": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inList": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inList": true		
            },
            {
              "columnName": "f3",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inList": true		
              }],
        "T4": [
          {
            "columnName": "f1",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inList": true		
            },
            {
              "columnName": "f2",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inList": true		
              },
              {
                "columnName": "f3",
                "type":listColumnType.Number,
                "isMandatory": true,
                  "inList": true		
                }],
          
      "T5": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inList": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inList": true		
            },
            {
              "columnName": "f3",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inList": true		
              }
    ],
      "T6": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inList": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inList": true		
            },
            {
              "columnName": "f3",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inList": true		
              }
    ]
  }
  tableData2 = {
    "T1": [
        {
        "columnName": "f1",
        "type":listColumnType.Number,
        "isMandatory": true,
          "inCreate": true	
        } ,
        {
          "columnName": "f2",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inCreate": true		
          }],
      "T2": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
          "inCreate": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inCreate": true		
            }],
      "T3": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inCreate": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inCreate": true		
            },
            {
              "columnName": "f3",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inCreate": true		
              }],
        "T4": [
          {
            "columnName": "f1",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inCreate": true		
            },
            {
              "columnName": "f2",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inCreate": true		
              },
              {
                "columnName": "f3",
                "type":listColumnType.Number,
                "isMandatory": true,
                  "inCreate": true		
                }],
          
      "T5": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inCreate": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inCreate": true		
            },
            {
              "columnName": "f3",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inCreate": true		
              }
    ],
      "T6": [
        {
          "columnName": "f1",
          "type":listColumnType.Number,
          "isMandatory": true,
            "inCreate": true		
          },
          {
            "columnName": "f2",
            "type":listColumnType.Number,
            "isMandatory": true,
              "inCreate": true		
            },
            {
              "columnName": "f3",
              "type":listColumnType.Number,
              "isMandatory": true,
                "inCreate": true		
              }
    ]
  }
  keys = [];
  public check(x: any,y:any):any {
    let rValue=null
    if (x == 'display')
    {
      this.order[this.currTable].forEach((i, index) => {
        if (i.columnName == y)
          rValue = index + 1;
      });
    }
    if (x == 'create')
    {
      this.order2[this.currTable].forEach((i, index) => {
        if (i.columnName == y)
          rValue = index + 1
      });
    }
    return rValue;
    //console.log(this.tableData[this.currTable][this.currTableIndex].inList)
  }

  
 
  
  currTableIndex: number = 0;
  currTable: string;
  
  displayedColumns = ['Name', 'Type', 'Mandatory', 'List'];
  displayedColumns2 = ['Name', 'Type', 'Mandatory', 'Create'];
  
  fields: any = {};
  
  constructor() {
    this.keys = Object.keys(this.tableData);
    this.setOrder();
    this.updateOrderFields();
    this.updateOrderFields2();
  }

  ngOnInit() {
    
  }

  updateOrderFields() {
    var obj = {};
    obj[this.currTable] = [];
    for(let i of this.tableData[this.currTable])
    if (i.inList) {
      obj[this.currTable].push(i);
    }
    this.order[this.currTable] = obj[this.currTable];
    console.log(this.order);

  }
  updateOrderFields2() {
    var obj = {};
    obj[this.currTable] = [];
    for(let i of this.tableData2[this.currTable])
    if (i.inCreate) {
      obj[this.currTable].push(i);
    }
    this.order2[this.currTable] = obj[this.currTable];
    console.log(this.order2);
  }

  generate() {
    
  }

}

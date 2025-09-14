import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop'
import { Component, OnInit } from '@angular/core';
import { FormArray } from '@angular/forms';
import { MatDialog } from '@angular/material';
import { listColumnType } from 'projects/fast-code-core/src/public_api';
import { GetFieldDataService } from '../byte-array-map/services/get-field-data.service';
@Component({
  selector: 'app-field-ordering',
  templateUrl: './field-ordering.component.html',
  styleUrls: ['./field-ordering.component.scss']
})
export class FieldOrderingComponent implements OnInit {
  public order = {};
  public dis = null;
  public selected;
  showFields(Name) {
    console.log(Name);
    this.dis = Name;
  }
  ngOnInit() {
  };
  public dataForm: FormArray;
  public myData = {};
  tableData = {
    "T1": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }
    ],
    "T2": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }],
    "T3": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      },
      {
        "fieldName": "f3",
        "isByteField": false
      }],
    "T4": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }
      ,
      {
        "fieldName": "f3",
        "isByteField": false
      },
      {
        "fieldName": "f4",
        "isByteField": false
      }],

    "T5": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }
      ,
      {
        "fieldName": "f3",
        "isByteField": false
      }
    ],
    "T6": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }
      ,
      {
        "fieldName": "f3",
        "isByteField": false
      }
    ]
  }
  tableData2 = {
    "T1": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }],
    "T2": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }],
    "T3": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      },
      {
        "fieldName": "f3",
        "isByteField": false
      }],
    "T4": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }
      ,
      {
        "fieldName": "f3",
        "isByteField": false
      },
      {
        "fieldName": "f4",
        "isByteField": false
      }],

    "T5": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }
      ,
      {
        "fieldName": "f3",
        "isByteField": false
      }
    ],
    "T6": [
      {
        "fieldName": "f1",
        "isByteField": true
      },
      {
        "fieldName": "f2",
        "isByteField": false
      }
      ,
      {
        "fieldName": "f3",
        "isByteField": false
      }
    ]
  }
  public keys = [];
  public key3 = [{}];
  public key4 = {
    "T1": [
      {
        "fieldName": "f1",
      },
      {
        "fieldName": "f2",
        "listOrder": "",
        "createOrder": ""
      }],
    "T2": [
      {
        "fieldName": "f1",
        "listOrder": "",
        "createOrder": ""
      },
      {
        "fieldName": "f2",
        "listOrder": "",
        "createOrder": ""
      }],
    "T3": [
      {
        "fieldName": "f1",
        "listOrder": "",
        "createOrder": ""
      },
      {
        "fieldName": "f2",
        "listOrder": "",
        "createOrder": ""
      },
      {
        "fieldName": "f3",
        "listOrder": "",
        "createOrder": ""
      }],
    "T4": [
      {
        "fieldName": "f1",
        "listOrder": "",
        "createOrder": ""
      },
      {
        "fieldName": "f2",
        "listOrder": "",
        "createOrder": ""
      }
      ,
      {
        "fieldName": "f3",
        "listOrder": "",
        "createOrder": ""
      },
      {
        "fieldName": "f4",
        "listOrder": "",
        "createOrder": ""
      }],

    "T5": [
      {
        "fieldName": "f1",
        "listOrder": "",
        "createOrder": ""
      },
      {
        "fieldName": "f2",
        "listOrder": "",
        "createOrder": ""
      }
      ,
      {
        "fieldName": "f3",
        "listOrder": "",
        "createOrder": ""
      }
    ],
    "T6": [
      {
        "fieldName": "f1",
        "listOrder": "",
        "createOrder": ""
      },
      {
        "fieldName": "f2",
        "listOrder": "",
        "createOrder": ""
      }
      ,
      {
        "fieldName": "f3",
        "listOrder": "",
        "createOrder": ""
      }
    ]
  };
  public key2 = [
    {
      column: 'ca',
      searchColumn: 'ca',
      label: 'ca',
      sort: true,
      filter: true,
      type: listColumnType.String
    },
    {
      column: 'flpa',
      searchColumn: 'flpa',
      label: 'flpa',
      sort: true,
      filter: true,
      type: listColumnType.Array
    },
    {
      column: 'fpa',
      searchColumn: 'fpa',
      label: 'fpa',
      sort: true,
      filter: true,
      type: listColumnType.Array
    },
    {
      column: 'id',
      searchColumn: 'id',
      label: 'id',
      sort: true,
      filter: true,
      type: listColumnType.Number,
    },
    {
      column: 'str',
      searchColumn: 'str',
      label: 'str',
      sort: true,
      filter: true,
      type: listColumnType.String,
    },
    {
      column: 'actions',
      label: 'Actions',
      sort: false,
      filter: false,
      type: listColumnType.String,
    }

  ];

  completed = true;
  constructor(public rec: GetFieldDataService, public dialog: MatDialog) {
    this.keys = Object.keys(this.tableData);
  }
  
  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.tableData[this.dis], event.previousIndex, event.currentIndex);
    this.setOrder();
    //this.setOrder(event.currentIndex,0)

  }
  drop2(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.tableData2[this.dis], event.previousIndex, event.currentIndex);

    this.setOrder();
  }
  setOrder() {
    var obj = {};
    let dis = this.dis;
    let tableData = this.tableData;
    obj[dis] = [];
    
    tableData[dis].forEach((i, index) => {
     
      this.tableData2[dis].forEach((j: any, index2: number) => {
        if (i.fieldName == j.fieldName) {
          obj[dis].push({ "fieldName": i.fieldName, "listOrder": index + 1, "createOrder": index2 + 1 });
        }
      });
    });
    this.order[dis] = obj[dis];
  }
  getPreview() {
    //let data = this.order;
    // let sorted = {};
    // Object
    // .keys(data).sort(function(a, b){
    //     return data[b] - data[a];
    // })
    // .forEach(function(key) {
    //     sorted[key] = data[key];
    // });

console.log(this.order);
      // this.dialog.open(PreviewComponent,
      //   {
      //     width: 'calc(100% - 260px)',
      //     height: '80%',
      //     data: this.key2,

      //   });

    }

    generate() {

    }

}
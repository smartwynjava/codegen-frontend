import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouterExtService } from '../RouterExtService.service';

@Component({
  selector: 'app-page-not-found',
  templateUrl: './page-not-found.component.html',
  styleUrls: ['./page-not-found.component.scss']
})
export class PageNotFoundComponent implements OnInit {

  constructor(
    private router: Router,
    private routerExtService: RouterExtService
  ) { }

  ngOnInit(  ) {
  }

  back(){
    let prevUrl = this.routerExtService.getPreviousUrl();
    let currUrl = this.routerExtService.getCurrentUrl();
    if(prevUrl == currUrl){
      this.router.navigate(['/fastcode/home']);
    } else {
      this.router.navigate([prevUrl]);
    }
  }

}

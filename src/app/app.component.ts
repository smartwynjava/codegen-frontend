import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router'
import { ServiceService } from './provider/service.service';
import { TranslateService } from '@ngx-translate/core';
import { FastCodeCoreTranslateUiService } from 'projects/fast-code-core/src/public_api';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { RouterExtService } from './RouterExtService.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'fastCode';
  url: any = '';

  constructor(
    private router: Router,
    private service: ServiceService,
    private translate: TranslateService,
    private fastCodeCoreTranslateUiService: FastCodeCoreTranslateUiService,
    private http: HttpClient,
    private routerExtService: RouterExtService,
  ) {
    this.http.options( environment.apiUrl + '/auth').subscribe(res => {
      console.log(res);
    })

    router.events.subscribe(e => {
      if (e instanceof NavigationEnd) {
        this.service.router.next(e.urlAfterRedirects);
        this.url = e.urlAfterRedirects.split("/")[2];
      }
    });

    translate.addLangs(["en", "fr"]);
    translate.setDefaultLang('en');

    let browserLang = translate.getBrowserLang();
    translate.use(browserLang.match(/en|fr/) ? browserLang : 'en').subscribe(() => {
      this.fastCodeCoreTranslateUiService.init();
    });
  }
}

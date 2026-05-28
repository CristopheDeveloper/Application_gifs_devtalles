import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenuComponent } from "../../components/side-menu/side-menu.component";


@Component({
  selector: 'app-dashbord-pages',
  imports: [RouterOutlet, SideMenuComponent],
  templateUrl: './dashbord-pages.component.html',
  styles: ``
})
export default class DashbordPagesComponent {

}

import { Component } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from "@angular/router";



interface MenuOption
{
    icon:string;
    lable:string;
    router:string;
    subLabel:string;
}

@Component({
  selector: 'gifs-side-menu-options',
  imports: [RouterLinkActive, RouterLinkWithHref],
  templateUrl: './side-menu-options.component.html',
  styles: ``
})
export class SideMenuOptionsComponent {

  menuOptions:  MenuOption[] =[
    {
        icon:'fa-solid fa-chart-line',
        lable:'Trending',
        subLabel:'Gifs Populares',
        router:'/dashboard/trending',
    },
    {
        icon:'fa-solid fa-magnifying-glass',
        lable:'search',
        subLabel:'Buscador gifs',
        router:'/dashboard/search',
    },
  ] ;
  
}

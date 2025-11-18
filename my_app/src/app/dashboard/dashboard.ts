import { Component} from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { HeroComponent } from "./home/home";
import { ContactUs } from "./contact-us/contact-us";
import { Projects } from "./projects/projects";
import { Skills} from "./skills/skills";
import { AboutComponent } from "./about/about";
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, Header, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}

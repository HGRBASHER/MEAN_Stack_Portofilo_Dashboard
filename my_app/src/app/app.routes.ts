import { Routes } from '@angular/router';
import { AboutComponent } from './dashboard/about/about';
import { ContactUs } from './dashboard/contact-us/contact-us';
import { HeroComponent} from './dashboard/home/home';
import { Dashboard } from './dashboard/dashboard';
import { Skills } from './dashboard/skills/skills';
import { Projects } from './dashboard/projects/projects';
import { NotFound } from './not-found/not-found';
import { Profile } from './profile/profile';
import { About as AboutProfile} from './profile/about/about';
import { ContactUs as ContactUsProfile } from './profile/contact-us/contact-us';
import { Home as HomeProfile} from './profile/home/home';
import { Skills as SkillsProfile } from './profile/skills/skills';
import { Projects as ProjectsProfile } from './profile/projects/projects';
import { Footer } from './dashboard/shared/footer/footer';


export const routes: Routes = [
  {path: 'dashboard',component :Dashboard ,children:[
  {path: '',redirectTo:'home',pathMatch:'full'},
  {path: 'home',component:HeroComponent},
  {path: 'about',component:AboutComponent},
  {path: 'contact-us',component:ContactUs},
  {path: 'skills',component:Skills},
  {path: 'projects',component:Projects},
  {path: 'footer' ,component:Footer}
]},
    {path: '',component:Profile,children:[
    {path: '',redirectTo:'home',pathMatch:'full'},
    {path: 'home',component:HomeProfile},
    {path: 'about',component:AboutProfile},
    {path: 'contact-us',component:ContactUsProfile},
    {path: 'skills',component:SkillsProfile},
    {path: 'projects',component:ProjectsProfile}
  ]},
{path:'**' ,component:NotFound},
];

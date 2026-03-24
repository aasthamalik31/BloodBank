import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {HomepageComponent} from './homepage/homepage.component';
import {GetHelpComponent} from './get-help/get-help.component';
import {AcceptorComponent} from './acceptor/acceptor.component';
import {DonaterComponent} from './donater/donater.component';
import {ResultsComponent} from './results/results.component';
import {RSdonorthankComponent} from './rsdonorthank/rsdonorthank.component';
import {LearnComponent} from './learn/learn.component';
import {RsloginSignupComponent} from './rslogin-signup/rslogin-signup.component';
import {RSeligibleComponent} from './rseligible/rseligible.component';



const routes: Routes = [
  {path: 'Index', component: HomepageComponent},
  {path: '', component: RsloginSignupComponent},
  {path: 'GetHelp', component: GetHelpComponent},
  {path: 'Accept-Blood', component: AcceptorComponent},
  {path: 'Donate-Blood', component: DonaterComponent},
  {path: 'Result', component: ResultsComponent},
  {path: 'RSdonorthank', component: RSdonorthankComponent},
  {path: 'learn', component: LearnComponent},
  {path: 'eligible', component: RSeligibleComponent}


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}

export const routingComponents = [HomepageComponent, GetHelpComponent, AcceptorComponent, DonaterComponent, ResultsComponent];

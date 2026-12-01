import { Routes } from '@angular/router';
import { ConferenceList } from './componants/conference-list/conference-list';
import { Friendslist } from './componants/friendslist/friendslist';
import { Notifications } from './componants/notifications/notifications';
import { Profile } from './componants/profile/profile';
import { ErrorPage } from './componants/error-page/error-page';

export const routes: Routes = [
    {path:'',redirectTo:'conflist',pathMatch:'full'},
    {path:'conflist',component:ConferenceList},
    {path:'friends',component:Friendslist},
    {path:'notif',component:Notifications},
    {path:'profile', component:Profile},
    {path:'**',component:ErrorPage}



];

import { Routes } from '@angular/router';
import { Index } from './pages/public/index';
import { PublicLayout } from './layout/public-layout/public-layout';
import { FdTour } from './pages/public/fd-tour/fd-tour';
import { FitTour } from './pages/public/fit-tour/fit-tour';
import { FdDetails } from './pages/public/fd-details/fd-details';
import { About } from './pages/public/about/about';
import { FitDetails } from './pages/public/fit-details/fit-details';

export const routes: Routes = [
    {
        path:'',
        component:PublicLayout,
        children:[
            {path:'', component:Index},
            {path:'fdtour', component:FdTour},
            {path:'fittour', component:FitTour},
            {path:'fd-details', component:FdDetails},
            {path:'about', component:About},
            {path:'FitDetails', component:FitDetails}
        ]
    }
];

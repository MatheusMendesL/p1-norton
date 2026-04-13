import { Routes } from '@angular/router';
import { CallsComponent } from "./calls/calls"
import { NewCallComponent } from "./new-call/new-call"

export const routes: Routes = [
    {path: "", component:  CallsComponent},
    {path: "newCall", component: NewCallComponent}
];

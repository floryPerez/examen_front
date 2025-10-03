import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { DependenciasListComponent } from './dependencias-list/dependencias-list.component';
import { DependenciasFormComponent } from './dependencias-form/dependencias-form.component';

const routes: Routes = [
  { path: '', component: DependenciasListComponent },
  { path: 'form', component: DependenciasFormComponent },
  { path: 'form/:id', component: DependenciasFormComponent }
];

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes),
    AppComponent,                // ← standalone components se importan aquí
    DependenciasListComponent,
    DependenciasFormComponent
  ],
  bootstrap: [AppComponent]       // arrancas con AppComponent
})
export class AppModule {}

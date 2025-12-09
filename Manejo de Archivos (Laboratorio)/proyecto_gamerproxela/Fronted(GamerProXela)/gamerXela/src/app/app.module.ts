import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { MatDialogModule } from '@angular/material/dialog';
import { IniciarSesionComponent } from './iniciar-sesion/iniciar-sesion.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CrearClienteComponent } from './vista-cliente/crear-cliente/crear-cliente.component';
import { ActualizarClienteComponent } from './vista-cliente/actualizar-cliente/actualizar-cliente.component';
import { VistaAdministradorComponent } from './vistas-empleados/vista-administrador/vista-administrador.component';
import { VistaCajeroComponent } from './vistas-empleados/vista-cajero/vista-cajero.component';
import { HttpClientModule } from '@angular/common/http';
import { VistaBodegaComponent } from './vistas-empleados/vista-bodega/vista-bodega.component';
import { VistaInventarioComponent } from './vistas-empleados/vista-inventario/vista-inventario.component';
import { CrearEmpleadoComponent } from './vistas-empleados/crear-empleado/crear-empleado.component';
import { ActualizarEmpleadoComponent } from './vistas-empleados/actualizar-empleado/actualizar-empleado.component';

@NgModule({
  declarations: [
    AppComponent,
    IniciarSesionComponent,
    CrearClienteComponent,
    ActualizarClienteComponent,
    VistaAdministradorComponent,
    VistaCajeroComponent,
    VistaBodegaComponent,
    VistaInventarioComponent,
    CrearEmpleadoComponent,
    ActualizarEmpleadoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    BrowserAnimationsModule,
    MatDialogModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

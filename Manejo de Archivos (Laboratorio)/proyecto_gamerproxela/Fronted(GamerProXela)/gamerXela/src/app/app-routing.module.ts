import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IniciarSesionComponent } from './iniciar-sesion/iniciar-sesion.component';
import { VistaCajeroComponent } from './vistas-empleados/vista-cajero/vista-cajero.component';
import { CrearClienteComponent } from './vista-cliente/crear-cliente/crear-cliente.component';
import { ActualizarClienteComponent } from './vista-cliente/actualizar-cliente/actualizar-cliente.component';
import { VistaAdministradorComponent } from './vistas-empleados/vista-administrador/vista-administrador.component';
import { VistaBodegaComponent } from './vistas-empleados/vista-bodega/vista-bodega.component';
import { VistaInventarioComponent } from './vistas-empleados/vista-inventario/vista-inventario.component';
import { CrearEmpleadoComponent } from './vistas-empleados/crear-empleado/crear-empleado.component';
import { ActualizarEmpleadoComponent } from './vistas-empleados/actualizar-empleado/actualizar-empleado.component';

const routes: Routes = [
  { path: 'actualizar-empleado', component: ActualizarEmpleadoComponent},
  { path: 'crear-empleado', component: CrearEmpleadoComponent},
  { path: 'actualizar-cliente', component: ActualizarClienteComponent },
  { path: 'crear-cliente', component: CrearClienteComponent },
  { path: 'vista-inventario', component: VistaInventarioComponent },
  { path: 'vista-bodega', component: VistaBodegaComponent },
  { path: 'vista-cajero', component: VistaCajeroComponent },
  { path: 'vista-administrador', component: VistaAdministradorComponent },
  { path: 'inicio-sesion', component: IniciarSesionComponent },
  { path: '', redirectTo: '/inicio-sesion', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

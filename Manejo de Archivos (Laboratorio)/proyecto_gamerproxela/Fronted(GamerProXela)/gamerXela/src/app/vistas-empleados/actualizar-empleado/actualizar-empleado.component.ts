import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from 'src/app/data.service';
import { Empleado } from 'src/entities/Empleado';
import { EmpleadoService } from 'src/services/EmpleadoService';

@Component({
  selector: 'app-actualizar-empleado',
  templateUrl: './actualizar-empleado.component.html',
  styleUrls: ['./actualizar-empleado.component.css']
})
export class ActualizarEmpleadoComponent implements OnInit {
  formEmpleado!: FormGroup;
  id: string = "";

  constructor(private empleadoService: EmpleadoService,
              private dataService: DataService,
              private formBuilder: FormBuilder,
              private router: Router) {}

  ngOnInit(): void {
    this.formEmpleado = this.formBuilder.group({
      nombres: [null, [Validators.required, Validators.maxLength(50)]],
      apellidos: [null, [Validators.required, Validators.maxLength(50)]],
      correo: [null, [Validators.required, Validators.email]],
      telefono: [null, [Validators.required, Validators.pattern('^[0-9]{8}$')]],
      direccion: [null, [Validators.required, Validators.maxLength(50)]],
      clave: [null, [Validators.required, Validators.maxLength(50)]]
    })
    this.buscarEmpleado();
  }

  buscarEmpleado() {
    const idEmpleado = this.dataService.getData('usuario');

    this.empleadoService.obtenerEmpleado(idEmpleado).subscribe({
      next: (empleado: Empleado) => {
        this.id = empleado.idEmpleado;
        
        this.formEmpleado.patchValue({
          nombres: empleado.nombres,
          apellidos: empleado.apellidos,
          correo: empleado.correo,
          telefono: empleado.telefono,
          direccion: empleado.direccion
        })
      },
      error: (error: any) => {}
    })
  }

  actualizarEmpleado() {
    const empleadoActualizado = this.formEmpleado.value as Empleado;
    empleadoActualizado.idEmpleado = this.dataService.getData('usuario');
    
    this.empleadoService.actualizarEmpleado(empleadoActualizado).subscribe({
      next: (respuesta: void) => {
        alert("Empleado Actualizado")
      },
      error: (error: any) => {}
    })
  }

  regresar() {
    const rol = this.dataService.getData('rol');
    
    if (rol == 1) {
      this.router.navigateByUrl("/vista-administrador");
    } else if (rol == 2) {
      this.router.navigateByUrl("/vista-cajero");
    } else if (rol == 3) {
      this.router.navigateByUrl("/vista-inventario");
    } else {
      this.router.navigateByUrl("/vista-bodega");
    }
  }

  cerrarSesion(): void {
    this.router.navigateByUrl("/vista-bodega");
  }
}

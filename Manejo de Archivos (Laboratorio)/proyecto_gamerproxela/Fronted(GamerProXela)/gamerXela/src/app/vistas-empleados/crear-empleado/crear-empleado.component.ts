import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmpleadoNuevo } from 'src/entities/outputs/EmpleadoNuevo';
import { EmpleadoService } from 'src/services/EmpleadoService';

@Component({
  selector: 'app-crear-empleado',
  templateUrl: './crear-empleado.component.html',
  styleUrls: ['./crear-empleado.component.css']
})
export class CrearEmpleadoComponent implements OnInit {
  form!: FormGroup;
  
  constructor(
    private empleadoService: EmpleadoService, 
    private formBuilder: FormBuilder, 
    private router: Router) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      rol: ['', Validators.required],
      sucursal: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      direccion: ['', Validators.required]
    });
  }

  crearEmpleado() {
    const empleadoNuevo = this.form.value as EmpleadoNuevo;

    console.log(empleadoNuevo);
    this.empleadoService.guardarEmpleado(empleadoNuevo).subscribe({
      next: (respuesta: Boolean) => {
        alert("Todo bien");
      },
      error: () => {}
    })
  }

  volverALaCaja() {
    this.router.navigateByUrl("/vista-administrador");
  }
}

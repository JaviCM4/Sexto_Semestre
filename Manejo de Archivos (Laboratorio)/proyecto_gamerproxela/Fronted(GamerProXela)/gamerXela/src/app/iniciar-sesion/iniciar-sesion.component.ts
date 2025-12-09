import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../data.service';
import { EmpleadoService } from 'src/services/EmpleadoService';
import { Credencial } from 'src/entities/Credencial';
import { EmpleadoActivo } from 'src/entities/EmpleadoActivo';

@Component({
  selector: 'app-iniciar-sesion',
  templateUrl: './iniciar-sesion.component.html',
  styleUrls: ['./iniciar-sesion.component.css']
})
export class IniciarSesionComponent implements OnInit {
  form!: FormGroup;
  datosCorrectos: boolean;
  formValido: boolean;

  constructor(private formBuilder: FormBuilder, private empleadoService: EmpleadoService, private dataService: DataService, private router: Router) {
    this.datosCorrectos = false;
    this.formValido = false;
  }

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      idEmpleado: [null,  [Validators.required, Validators.maxLength(50)]],
      clave: [null,  [Validators.required, Validators.maxLength(25)]]
    });
  }

  iniciarSesion(): void {
    this.datosCorrectos = false;

    if (this.form.valid) {
      const datosDeIngreso = this.form.value as Credencial;
    
      this.empleadoService.verificarCredencialesEmpleado(datosDeIngreso).subscribe({
        next: (respuesta: EmpleadoActivo) => {
          this.dataService.setData('usuario', respuesta.idEmpleado);
          this.dataService.setData('rol', respuesta.rol);

          if (respuesta.rol == 1) {
            this.router.navigateByUrl("/vista-administrador");
          } else if (respuesta.rol == 2) {
            this.router.navigateByUrl("/vista-cajero");
          } else if (respuesta.rol == 3) {
            this.router.navigateByUrl("/vista-inventario");
          } else {
            this.router.navigateByUrl("/vista-bodega");
          }
        },
        error: (error: any) => {
          this.datosCorrectos = true;
        }
      })
    } else {
      alert("Faltan los Datos");
    }
  }
}
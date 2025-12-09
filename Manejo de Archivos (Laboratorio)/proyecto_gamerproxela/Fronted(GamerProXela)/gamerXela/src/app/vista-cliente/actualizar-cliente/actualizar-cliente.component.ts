import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from 'src/app/data.service';
import { Cliente } from 'src/entities/Cliente';
import { Credencial } from 'src/entities/Credencial';
import { ClienteService } from 'src/services/ClienteService';
import { EmpleadoService } from 'src/services/EmpleadoService';

@Component({
  selector: 'app-actualizar-cliente',
  templateUrl: './actualizar-cliente.component.html',
  styleUrls: ['./actualizar-cliente.component.css']
})
export class ActualizarClienteComponent implements OnInit {
  /* Formularios */
  formNit!: FormGroup; formDatosActualizados!: FormGroup; formAdmin!: FormGroup; formAdmin2!: FormGroup;
  /* Datos Clientes */
  tipos: string = "----"; puntos: string = "----";
  /* Activar o Desactivar Elementos */
  mostrarBoton: boolean = false; mostrarFormAdmin: boolean = false; mostrarFormAdmin2: boolean = false; 
  /* Cliente */
  clienteAActualizar!: Cliente;

  constructor(private formBuilder: FormBuilder, 
              private clienteService: ClienteService, 
              private empleadoService: EmpleadoService, 
              private dataService: DataService, 
              private router: Router) {}

  ngOnInit(): void {
    this.formNit = this.formBuilder.group({
      nit: [null, [Validators.required, Validators.pattern('^[0-9]+$')]],
    });
    this.formDatosActualizados = this.formBuilder.group({
      nombres: [null, [Validators.required, Validators.maxLength(50)]],
      apellidos: [null, [Validators.required, Validators.maxLength(50)]],
      correo: [null, [Validators.required, Validators.email]],
      telefono: [null, [Validators.required, Validators.pattern('^[0-9]{8}$')]],
      direccion: [null, [Validators.required, Validators.maxLength(50)]],
    });
    this.formAdmin = this.formBuilder.group({
      idEmpleado: [null,  [Validators.required, Validators.maxLength(50)]],
      clave: [null,  [Validators.required, Validators.maxLength(25)]]
    });
    this.formAdmin2 = this.formBuilder.group({
      idEmpleado: [null,  [Validators.required, Validators.maxLength(50)]],
      clave: [null,  [Validators.required, Validators.maxLength(25)]]
    });
  }

  buscarClientePorNit() {
    this.mostrarFormAdmin = false;
    this.mostrarFormAdmin2 = false;

    if (this.formNit.valid) {
      const nitCliente = this.formNit.value.nit;
      this.mostrarBoton = false;

      this.clienteService.obtenerCliente(nitCliente).subscribe({
        next: (respuesta: Cliente) => {
          this.formDatosActualizados.patchValue({
            nombres: respuesta.nombres,
            apellidos: respuesta.apellidos,
            correo: respuesta.correo,
            telefono: respuesta.telefono,
            direccion: respuesta.direccion
          })

          if (respuesta.tarjeta != 0) {
            if (respuesta.tarjeta == 1) {
              this.tipos = "Común";
            } else if (respuesta.tarjeta == 2) {
              this.tipos = "Oro";
            } else if (respuesta.tarjeta == 3) {
              this.tipos = "Platino";
            } else if (respuesta.tarjeta == 4) {
              this.tipos = "Diamante";
            }
            this.puntos = respuesta.puntos.toString();
          } else {
            this.tipos = "----";
            this.puntos = "----";
            this.mostrarBoton = true;
          }
        },
        error: (error: any) => {
          this.formDatosActualizados.reset();
          this.tipos = "----";
          this.puntos = "----";
          alert("No hay Cliente con ese Nit");
        }
      })
    } else {
      console.log("No es Valido");
    }
  }

  pedirAutorizacionAdmin() {
    this.solicitarAutorizacion2();
  }

  actualizarCliente(): void {
    const datosDeIngreso = this.formAdmin2.value as Credencial;
    datosDeIngreso.cajero = this.dataService.getData('usuario');

    this.empleadoService.verificarAdmin(datosDeIngreso).subscribe({
      next: (respuesta: Boolean) => {
        if (respuesta) {
          if (this.formDatosActualizados.valid) {
            const nitCliente = this.formNit.value;
            const valores = this.formDatosActualizados.value;
          
            this.clienteAActualizar = {nit: nitCliente.nit, nombres: valores.nombres, apellidos: valores.apellidos, correo: valores.correo, telefono: valores.telefono, direccion: valores.direccion, tarjeta: parseInt(this.tipos, 10), puntos: parseInt(this.puntos, 10), acumulados: 0}
            this.clienteService.actualizarCliente(this.clienteAActualizar).subscribe({
              next: (respuesta: Boolean) => {
                if (respuesta) {
                  this.formNit.reset(); this.formDatosActualizados.reset(); this.formAdmin2.reset();
                  this.tipos = "----"; this.puntos = "----";
                  this.mostrarFormAdmin2 = false;
                  this.mostrarFormAdmin = false;
                  this.mostrarBoton = false;
                  alert("Datos del Cliente, Actualizados");
                } else {
                  alert("Error al Actualizar los Datos");
                }
              },
              error: () => {}
            })
          } else {
            alert("Formulario Incompleto");
          }
        } else {
          alert("Datos del Administrador Incorrectos");
        }
        this.formAdmin2.reset();
      },
      error: () => {}
    })
  }

  verificarAdminEIncrementarTarjeta() {
    this.mostrarFormAdmin = false;
    this.mostrarFormAdmin2 = false;

    const datosDeIngreso = this.formAdmin.value as Credencial;
    datosDeIngreso.cajero = this.dataService.getData('usuario');

    this.empleadoService.verificarAdmin(datosDeIngreso).subscribe({
      next: (respuesta: Boolean) => {
        if (respuesta) {
          this.clienteService.aumentarTarjeta(this.formNit.value.nit).subscribe();
          alert("Solicitud Aceptada, Tarjeta Asignada");
          this.buscarClientePorNit();
        } else {
          alert("Datos del Administrador Incorrectos");
        }
        this.formAdmin.reset();
      },
      error: () => {
        //this.alertaDatosAdminIncorrectos();
      }
    })
  }

  

  solicitarAutorizacion() {
    this.mostrarFormAdmin = true;
  }

  solicitarAutorizacion2() {
    this.mostrarFormAdmin2 = true;
  }

  volverALaCaja() {
    this.router.navigateByUrl("/vista-cajero");
  }
}

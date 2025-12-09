import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Cliente } from 'src/entities/Cliente';
import { ClienteService } from 'src/services/ClienteService';

@Component({
  selector: 'app-crear-cliente',
  templateUrl: './crear-cliente.component.html',
  styleUrls: ['./crear-cliente.component.css']
})
export class CrearClienteComponent implements OnInit {
  form!: FormGroup;

  constructor(private formBuilder: FormBuilder, private clienteService: ClienteService, private router: Router) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      nit: [null, [Validators.required, Validators.pattern('^[0-9]+$')]],
      nombres: [null, [Validators.required, Validators.maxLength(50)]],
      apellidos: [null, [Validators.required, Validators.maxLength(50)]],
      correo: [null, [Validators.required, Validators.email]],
      telefono: [null, [Validators.required, Validators.pattern('^[0-9]{8}$')]],
      direccion: [null, [Validators.required, Validators.maxLength(50)]],
    });
  }

  crearCliente(): void {
    if (this.form.valid) {
      const clienteNuevo = this.form.value as Cliente;
      clienteNuevo.tarjeta = 0;
      clienteNuevo.puntos = 0;
      clienteNuevo.acumulados = 0;

      this.clienteService.crearCliente(clienteNuevo).subscribe({
        next: (respuesta: Cliente) => {
          this.router.navigateByUrl("/vista-cajero");
        },
        error: (error: any) => {
          console.log("Nit Repetido")
        }
      })
    }
  }

  volverALaCaja() {
    this.router.navigateByUrl("/vista-cajero");
  }
}

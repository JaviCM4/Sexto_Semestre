import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from 'src/app/data.service';
import { Credencial } from 'src/entities/Credencial';
import { ProductoParte } from 'src/entities/ProductoParte';
import { ClienteService } from 'src/services/ClienteService';
import { ControlProductoService } from 'src/services/ControlProductoService';
import { EmpleadoService } from 'src/services/EmpleadoService';
import { ProductoService } from 'src/services/ProductoService';
import { VentaService } from 'src/services/VentaService';

@Component({
  selector: 'app-vista-cajero',
  templateUrl: './vista-cajero.component.html',
  styleUrls: ['./vista-cajero.component.css']
})
export class VistaCajeroComponent implements OnInit {
  sales: {codigo: number, nombre: string, precio: number, cantidad: number, total: number }[] = [{codigo: 0, nombre: "", precio: 0, cantidad: 0, total: 0 }];
  formCliente!: FormGroup;
  permitirDescuento: boolean = false;
  /* Para Visualización */
  visualizarPreguntaDescuento: boolean = false; visualizarMensajeDeError: boolean = false; visualizarPreguntaTarjeta: boolean = false; visualizarFormAdmin: boolean = false;
  /* Alertas */
  mostrarAlertaNitNoIngresado: boolean = false; mostrarAlertaPuntosInsuficientes: boolean = false; mostrarAlertaNitIncorrecto: boolean = false; mostrarAlertaDatosAdminIncorrectos: boolean = false;
  /* Datos Cliente */
  puntosCliente: number = 0; pagoTotalCliente: number = 0; descuento: number = 0; nitCliente!: string; tipoTarjeta!: string; mensaje!: string;
  formAdmin!: FormGroup;
  data: any; idEmpleado: any;
  fecha: Date = new Date();

  constructor(private formBuilder: FormBuilder, 
              private clienteService: ClienteService, 
              private empleadoService: EmpleadoService,
              private controlProductoService: ControlProductoService,
              private ventaService: VentaService, 
              private productoService: ProductoService, 
              private dataService: DataService, 
              private router: Router) {}

  ngOnInit(): void {
    this.data = this.dataService.getData('rol');

    if (this.data != 2) {
      this.router.navigateByUrl("/inicio-sesion");
    }
    this.formCliente = this.formBuilder.group({
      nombre: [null, [Validators.required, Validators.maxLength(50)]],
      nit: [null, [Validators.required, Validators.maxLength(25)]]
    });
    this.formAdmin = this.formBuilder.group({
      idEmpleado: [null,  [Validators.required, Validators.maxLength(50)]],
      clave: [null,  [Validators.required, Validators.maxLength(25)]]
    });
    this.idEmpleado = this.dataService.getData('usuario');
  }

  agregarFila(): void {
    this.sales.push({codigo: 0, nombre: "", precio: 0, cantidad: 0, total: 0 });
  }

  eliminarFila(indice: number): void {
    if (this.sales.length != 1) {
      this.sales.splice(indice, 1);
    }
  }

  buscarProducto(index: number): void {
    const fila = this.sales[index];

    this.productoService.obtenerProductoPartes(fila.codigo).subscribe({
      next: (respuesta: ProductoParte) => {
        fila.nombre = respuesta.nombre; 
        fila.precio = respuesta.precio;
      },
      error: (error: any) => {
        alert("Codigo Incorrecto");
      }
    })
    if (fila.cantidad != 0) {
      this.calcularProducto(index);
    }
  }

  calcularProducto(index: number): number {
    const row = this.sales[index];

    if (row.cantidad == null) {row.cantidad = 0}
    this.controlProductoService.consultarExistenciaProducto(this.idEmpleado, row.codigo).subscribe({
      next: (respuesta: number) => {
        if (respuesta >= row.cantidad ) {
          row.total = (row.precio || 0) * (row.cantidad || 0);
        } else {
          if (respuesta <= 1) {
            alert(`Cantidad no Disponible, no hay Unidades`);
          } else {
            alert(`Cantidad no Disponible, solo se cuenta con ${respuesta} unidades`);
          }
          row.total = 0;
          row.cantidad = 0;
        }
      },
      error: () => {}
    })
    return 0;
  }

  obtenerTotalAPagar(): number {
    this.pagoTotalCliente = this.sales.reduce((total, row) => total + (row.total || 0), 0);
    return this.pagoTotalCliente - this.descuento;
  }

  verificarDescuento(): void {
    const clienteActual = this.formCliente.value;

    if (clienteActual.nit != "cf" && clienteActual.nit != "CF") {
      this.clienteService.obtenerPuntosCliente(clienteActual.nit).subscribe({
        next: (respuesta: number) => {
          if (respuesta > 0) {
            this.puntosCliente = respuesta;
            this.visualizarPreguntaDescuento = true;
          } else {
            this.alertaPuntosInsuficientes();
          }
        },
        error: (error: any) => {
          this.alertaNitNoIngresado();
        }
      })
    } else {
      this.alertaNitIncorrecto();
    }
  }

  aplicarDescuento() {
    if (this.pagoTotalCliente >= this.puntosCliente) {
      this.descuento = this.puntosCliente;
    } else {
      this.descuento = this.pagoTotalCliente;
    }
    const cliente = this.formCliente.value;

    /* Podemos cambiarlo de posición */
    this.clienteService.descontarPuntos(cliente.nit, this.descuento).subscribe();
    this.visualizarPreguntaDescuento = false;
    this.permitirDescuento = true;
    this.obtenerTotalAPagar();
  }

  cerrarConsulta() {
    this.visualizarPreguntaDescuento = false;
    this.puntosCliente = 0;
  }

  async pagar(): Promise<void> {
    const cliente = this.formCliente.value;

    if (this.formCliente.valid) {
      if (await this.verificarLista()) {
        this.empleadoService.obtenerSucursal(this.idEmpleado).subscribe({
          next: (respuesta: number) => {
            if (cliente.nit == "cf" || cliente.nit == "CF") {
              cliente.nit = 0;
            }

            console.log(cliente)
            const ventaData = {
              sucursal: respuesta,
              nombre: cliente.nombre,
              nit: cliente.nit,
              idEmpleado: this.idEmpleado,
              descuento: this.descuento,
              detalles: this.sales
            };
        
            this.ventaService.realizarVenta(ventaData).subscribe({
              next: (respuesta: boolean) => {

                if (respuesta) {
                  this.clienteService.aumentarPuntosCliente(cliente.nit, this.obtenerTotalAPagar()).subscribe({
                    next: (respuesta: any) => {
                      alert("Compra Realizada, " + respuesta.message);
                      this.nitCliente = cliente.nit;

                      this.clienteService.verificarPagosAcumulados(cliente.nit).subscribe({
                        next: (respuesta: Boolean) => {
                          if (respuesta) {
                            this.preguntarTarjeta();
                          }
                        },
                        error: (error: any) => {
                          console.log(error);
                        }
                      })
                    },
                    error: (error: any) => {
                      console.log(error);
                    }
                  })
                } else {
                  alert("Error, al realizar la Compra");
                }
                this.formCliente.reset();
                this.sales = [{codigo: 0, nombre: "", precio: 0, cantidad: 0, total: 0 }];
              },
              error: (error: any) => {}
            });
          },
          error: (error: any) => {}
        })
      } else {
        alert("No se realizo la Venta")
      }
    } else {
      alert("Debe llenar los datos del Cliente")
    }
  }

  preguntarTarjeta() {
    this.clienteService.obtenerTarjeta(this.nitCliente).subscribe({
      next: (numero: number) => {
        if (numero == 1) {
          this.tipoTarjeta = "Común";
          this.mensaje = "Al subir a Tarjeta a (Oro) obtendrá 10 puntos por cada Q200 gastados"
        } else if (numero == 2) {
          this.tipoTarjeta = "Oro";
          this.mensaje = "Al subir a Tarjeta a (Platino) obtendrá 20 puntos por cada Q200 gastados"
        } else if (numero == 3) {
          this.tipoTarjeta = "Platino";
          this.mensaje = "Al subir a Tarjeta a (Diamanete) obtendrá 30 puntos por cada Q200 gastados"
        }
      },
      error: (error: any) => {
        console.log(error);
      }
    })
    this.visualizarPreguntaTarjeta = true;
  }

  aplicarSubidaDeTarjeta(): void {
    this.visualizarPreguntaTarjeta = false;
    this.visualizarFormAdmin = true;
  }

  cerrarConsultaTarjeta(): void {
    this.visualizarPreguntaTarjeta = false;
  }

  async verificarLista(): Promise<boolean> {
    const codigosEncontrados = new Set<number>();
    const verificacionPromises: Promise<boolean>[] = [];

    for (const venta of this.sales) {
        if (venta.codigo === 0 || venta.cantidad === 0) {
            alert("Debe Eliminar o Completar las filas que tenga código 0 y cantidad 0");
            return Promise.resolve(false);
        } else if (codigosEncontrados.has(venta.codigo)) {
            alert(`El código ${venta.codigo} ya está registrado`);
            return Promise.resolve(false);
        } else {
            const verificacion = new Promise<boolean>((resolve) => {
                this.controlProductoService.consultarExistenciaProducto(this.idEmpleado, venta.codigo).subscribe({
                    next: (respuesta: number) => {
                        if (respuesta < venta.cantidad) {
                            alert(`No hay suficiente cantidad para el producto ${venta.nombre}`);
                            resolve(false);
                        } else {
                            resolve(true);
                        }
                    },
                    error: (error: any) => {
                        console.error('Error en la consulta:', error);
                        resolve(false);
                    }
                });
            });
            verificacionPromises.push(verificacion);
        }
        codigosEncontrados.add(venta.codigo);
    }
    return Promise.all(verificacionPromises).then(results => {
        return !results.includes(false);
    });
  }


  verificarAdminEIncrementarTarjeta() {
    this.visualizarFormAdmin = false;

    const datosDeIngreso = this.formAdmin.value as Credencial;
    datosDeIngreso.cajero = this.dataService.getData('usuario');

    this.empleadoService.verificarAdmin(datosDeIngreso).subscribe({
      next: (respuesta: Boolean) => {
        if (respuesta) {
          this.clienteService.aumentarTarjeta(this.nitCliente).subscribe();
          alert("Solicitud Aceptada, Tarjeta Aumentada");
        } else {
          alert("Datos del Administrador Incorrectos");
        }
        this.formAdmin.reset();
      },
      error: (error: any) => {
        console.log(error);
      }
    })
  }

  crear(): void {
    this.router.navigateByUrl("/crear-cliente");
  }

  actualizar(): void {
    this.router.navigateByUrl("/actualizar-cliente");
  }

  verPerfil(): void {
    this.router.navigateByUrl("/actualizar-empleado");
  }

  cerrarSesion(): void {
    this.dataService.resetData();
    this.router.navigateByUrl("/inicio-sesion");
  }


  /* Mensajes de Alerta Temporal */
  alertaNitNoIngresado(): void {
    this.mostrarAlertaNitNoIngresado = true;
    setTimeout(() => {
      this.mostrarAlertaNitNoIngresado = false;
    }, 5000);
  }

  alertaPuntosInsuficientes(): void {
    this.mostrarAlertaPuntosInsuficientes = true;
    setTimeout(() => {
      this.mostrarAlertaPuntosInsuficientes = false;
    }, 5000);
  }

  alertaNitIncorrecto(): void {
    this.mostrarAlertaNitIncorrecto = true;
    setTimeout(() => {
      this.mostrarAlertaNitIncorrecto = false;
    }, 5000);
  }

  alertaDatosAdminIncorrectos(): void {
    this.mostrarAlertaDatosAdminIncorrectos = true;
    setTimeout(() => {
      this.mostrarAlertaDatosAdminIncorrectos = false;
    }, 5000);
  }
}

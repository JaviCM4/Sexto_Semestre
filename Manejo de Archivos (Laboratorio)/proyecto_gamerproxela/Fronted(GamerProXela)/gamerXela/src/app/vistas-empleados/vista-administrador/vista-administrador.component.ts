import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from 'src/app/data.service';
import { ClienteFrecuente } from 'src/entities/inputs/ClienteFrecuente';
import { DetalleVenta } from 'src/entities/inputs/DetalleVenta';
import { ProdcutoVenta } from 'src/entities/inputs/ProductoVenta';
import { SucursalIngreso } from 'src/entities/inputs/SucursalIngreso';
import { VentaPeriodo } from 'src/entities/inputs/VentaPeriodo';
import { SucursalService } from 'src/services/SucursalService';

@Component({
  selector: 'app-vista-administrador',
  templateUrl: './vista-administrador.component.html',
  styleUrls: ['./vista-administrador.component.css']
})
export class VistaAdministradorComponent implements OnInit {
  listaSurcusales: {nombre: string, telefono: number; direccion: string, descuento: string, montoC: string, montoS: string}[] = [];
  listaProductos: {codigo: number, nombre: string, total: string}[] = [];
  listaClientes: {nit: number, nombre: string, descuento: string, montoC: string, montoS: string}[] = [];
  listaDescuentoPeriodo: {venta: number, nit: number, nombre: string, descuento: string, montoS: string, montoC: string}[] = []
  listaDetalleDescuento: {nombre: string, precio: string, cantidad: string}[] = []
  listaVentasPeriodo: {venta: number, nit: number, nombre: string, descuento: string, montoS: string, montoC: string}[] = []
  listaDetalleVenta: {nombre: string, precio: string, cantidad: string}[] = []
  /* Fechas */
  fechaInicio: string = 'T00:00:00'; fechaFinal: string = 'T23:59:59'; titulo!: string;
  /* Valores Booleanos para mostrar Reportes */
  mostrarDescuentos: boolean = false;
  mostrarDetalleDescuento: boolean = false;
  mostrarSucursales: boolean = true; 
  mostrarProductos: boolean = false; 
  mostrarClientes: boolean = false; 
  mostrarMayoresVentas: boolean = false;
  mostrarDetalle: boolean = false;
  data: any;

  constructor(private sucursalService: SucursalService,
              private dataService: DataService, 
              private router: Router) {}

  ngOnInit(): void {
    this.data = this.dataService.getData('rol');
    
    if (this.data != 1) {
      this.router.navigateByUrl("/inicio-sesion");
    }
    this.mostraListaDeSucursales();
  }

  crearEmpleado() {
    this.router.navigateByUrl("/crear-empleado");
  }

  mostraListaDeSucursales() {
    this.mostrarSucursales = true;
    this.mostrarDescuentos = this.mostrarProductos = this.mostrarClientes = this.mostrarMayoresVentas = false;
    this.listaSurcusales = [];

    this.sucursalService.listaDeIngresosPorSucursal().subscribe({
      next: (filas: SucursalIngreso[]) => {
        filas.slice(0, 2).forEach((fila, index) => {
          this.listaSurcusales.push({
            nombre: fila.nombre, 
            telefono: fila.telefono,
            direccion: fila.direccion,
            descuento: "Q." + fila.descuento + ".00",
            montoC: "Q." + (fila.monto - fila.descuento) + ".00",
            montoS: "Q." + fila.monto + ".00"
          });
        });
      },
      error: () => {}
    })
  }

  mostrarListaDeProductosMasVendidos() {
    this.mostrarProductos = true;
    this.mostrarDescuentos = this.mostrarSucursales = this.mostrarClientes = this.mostrarMayoresVentas = false;
    this.listaProductos = [];

    this.sucursalService.listaDeProductosMasVendidos().subscribe({
      next: (respuesta: ProdcutoVenta[]) => {
        respuesta.slice(0, 10).forEach((fila, index) => {
          this.listaProductos.push({
            codigo: fila.codigo,
            nombre: fila.nombre,
            total: fila.total + " unidades"
          });
        });
      },
      error: () => {}
    })
  }

  mostrarListaDeClientesFrecuentes() {
    this.mostrarClientes = true;
    this.mostrarDescuentos = this.mostrarSucursales = this.mostrarProductos = this.mostrarMayoresVentas = false;
    this.listaClientes = [];

    this.sucursalService.listaDeClientesFrecuentes().subscribe({
      next: (respuesta: ClienteFrecuente[]) => {
        respuesta.slice(0, 10).forEach((fila, index) => {
          this.listaClientes.push({
            nit: fila.nit,
            nombre: fila.nombre,
            descuento: "Q." + fila.descuento + ".00",
            montoC: "Q." + (fila.monto - fila.descuento) + ".00",
            montoS: "Q." + fila.monto + ".00",
          });
        });
      },
      error: () => {}
    })
  }

  mostrarListaDescuentosPorPeriodo(): void {
    this.mostrarDescuentos = true;
    this.mostrarMayoresVentas = this.mostrarSucursales = this.mostrarProductos = this.mostrarClientes = false;
    this.listaDescuentoPeriodo = [];
    this.fechaInicio = 'T00:00:00';
    this.fechaFinal = 'T23:59:59';
  }

  mostrarListaDeVentasMasGrandesPorPeriodo(): void {
    this.mostrarMayoresVentas = true;
    this.mostrarDescuentos = this.mostrarSucursales = this.mostrarProductos = this.mostrarClientes = false;
    this.listaVentasPeriodo = [];
    this.fechaInicio = 'T00:00:00';
    this.fechaFinal = 'T23:59:59';
  }

  buscarDescuentoPorPeriodo() {
    this.listaDescuentoPeriodo = [];

    if (!this.fechaInicio.includes("T00:00:00") && !this.fechaFinal.includes("T23:59:59")) {
      this.sucursalService.listaDeDescuentoVentaPeriodo(this.fechaInicio + "T00:00:00", this.fechaFinal + "T23:59:59").subscribe({
        next: (respuesta: VentaPeriodo[]) => {
          respuesta.slice(0, 10).forEach((fila, index) => {
            this.listaDescuentoPeriodo.push({
              venta: fila.venta,
              nit: fila.nit,
              nombre: fila.nombre,
              descuento: "Q." + fila.descuento + ".00",
              montoS: "Q." + fila.monto + ".00",
              montoC: "Q." + (fila.monto - fila.descuento) + ".00"
            });
          });
        },
        error: () => {}
      })
    } else {
      alert("Seleccione una Fecha")
    }
  }

  detalleDescuentoFila(indice: number) {
    const fila = this.listaDescuentoPeriodo[indice];
    this.mostrarDetalleDescuento = true;

    this.sucursalService.listaDetalleVentasPeriodo(fila.venta).subscribe({
      next: (respuesta: DetalleVenta[]) => {
        this.titulo =  "Detalle de Venta No.Factura " + fila.venta;
        respuesta.slice(0, 10).forEach((filaNueva, index) => {
          this.listaDetalleDescuento.push({
            nombre: filaNueva.nombre,
            precio: "Q." + filaNueva.precio + ".00",
            cantidad: filaNueva.cantidad + " unidades"
          });
        });
      },
      error: () => {}
    })
  }

  ocultarDetalleDescuento(): void {
    this.listaDetalleDescuento = [];
    this.mostrarDetalleDescuento = false;
  }

  buscarVentasPorPeriodo() {
    this.listaVentasPeriodo = [];

    if (!this.fechaInicio.includes("T00:00:00") && !this.fechaFinal.includes("T23:59:59")) {
      this.sucursalService.listaDeVentasMasGrandesPorPeriodo(this.fechaInicio + "T00:00:00", this.fechaFinal + "T23:59:59").subscribe({
        next: (respuesta: VentaPeriodo[]) => {
          respuesta.slice(0, 10).forEach((fila, index) => {
            this.listaVentasPeriodo.push({
              venta: fila.venta,
              nit: fila.nit,
              nombre: fila.nombre,
              descuento: "Q." + fila.descuento + ".00",
              montoS: "Q." + fila.monto + ".00",
              montoC: "Q." + (fila.monto - fila.descuento) + ".00"
            });
          });
        },
        error: () => {}
      })
    } else {
      alert("Seleccione una Fecha")
    }
  }

  detalleFila(indice: number) {
    const fila = this.listaVentasPeriodo[indice];
    this.mostrarDetalle = true;

    this.sucursalService.listaDetalleVentasPeriodo(fila.venta).subscribe({
      next: (respuesta: DetalleVenta[]) => {
        this.titulo =  "Detalle de Venta No.Factura " + fila.venta;
        respuesta.slice(0, 10).forEach((filaNueva, index) => {
          this.listaDetalleVenta.push({
            nombre: filaNueva.nombre,
            precio: "Q." + filaNueva.precio + ".00",
            cantidad: filaNueva.cantidad + " unidades"
          });
        });
      },
      error: () => {}
    })
  }

  ocultarDetalle(): void {
    this.listaDetalleVenta = [];
    this.mostrarDetalle = false;
  }

  verPerfil(): void {
    this.router.navigateByUrl("/actualizar-empleado");
  }

  cerrarSesion(): void {
    this.dataService.resetData();
    this.router.navigateByUrl("/inicio-sesion");
  }
}

//C:\Users\DELL\Videos\Captures
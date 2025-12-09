import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from 'src/app/data.service';
import { Inventario } from 'src/entities/Inventario';
import { Producto } from 'src/entities/Producto';
import { ControlProductoService } from 'src/services/ControlProductoService';
import { EmpleadoService } from 'src/services/EmpleadoService';
import { ProductoService } from 'src/services/ProductoService';

@Component({
  selector: 'app-vista-inventario',
  templateUrl: './vista-inventario.component.html',
  styleUrls: ['./vista-inventario.component.css']
})
export class VistaInventarioComponent implements OnInit{
  sales: {codigo: number, nombre: string, disponible: number, bodega: number, cantidad: number, pasillo: number }[] = [{ codigo: 0, nombre: "", disponible: 0, bodega: 0, cantidad: 0, pasillo: 0 }];
  mostrarFormProducto: boolean = false;
  indiceProductoDetalle: number = 0;
  formProducto!: FormGroup;
  data: any

  constructor(private controlProductoService: ControlProductoService,
    private productoService: ProductoService,
    private empleadoService: EmpleadoService,
    private formBuilder: FormBuilder,
    private dataService: DataService, 
    private router: Router) {}

  ngOnInit(): void {
    this.data = this.dataService.getData('rol');

    if (this.data != 3) {
      this.router.navigateByUrl("/inicio-sesion");
    }
    this.formProducto = this.formBuilder.group({
      codigo_producto: [ null, [Validators.required, Validators.maxLength(50)]],
      nombre: [null,  [Validators.required, Validators.maxLength(50)]],
      descripcion: [null,  [Validators.required, Validators.maxLength(255)]],
      categoria: [null,  [Validators.required, Validators.maxLength(50)]],
      precio: [null,  [Validators.required, Validators.maxLength(20)]]
    });
  }

  buscarProducto(indice: number): void {
    const fila = this.sales[indice];
    const idEmpleado = this.dataService.getData('usuario');

    this.empleadoService.obtenerSucursal(idEmpleado).subscribe({
      next: (respuesta: number) => {

        this.controlProductoService.obtenerInventario(fila.codigo, respuesta).subscribe({
          next: (respuesta: Inventario) => {
            console.log(respuesta);
            fila.nombre = respuesta.nombre;
            fila.disponible = respuesta.disponible;
            fila.bodega = respuesta.bodega;
            fila.pasillo = respuesta.pasillo;
          },
          error: () => {}
        });
      },
      error: () => {}
    })
  }

  ingresarProductos(): void {
    const idEmpleado = this.dataService.getData('usuario');

    this.empleadoService.obtenerSucursal(idEmpleado).subscribe({
      next: (respuesta: number) => {
        const ingresoData = {
          sucursal: respuesta,
          productos: this.sales
        };

        this.controlProductoService.aumentarDisponibilidadProductos(ingresoData).subscribe({
          next: (respuesta: Boolean) => {
            if (respuesta) {
              alert("Proceso Exitoso, productos Disponibles");
            } else {
              alert("Error, al Modificar Disponibilidad");
            }
            this.sales = [{ codigo: 0, nombre: "", disponible: 0, bodega: 0, cantidad: 0, pasillo: 0 }];
          },
          error: () => {}
        });
      },
      error: () => {}
    })
  }

  agregarFila(): void {
    this.sales.push({codigo: 0,  nombre: "", disponible: 0, bodega: 0, cantidad: 0, pasillo: 0 });
  }

  actualizarProducto(): void {
    const productoActualizado = this.formProducto.value as Producto;

    this.productoService.actualizarProducto(productoActualizado).subscribe({
      next: (respuesta: Boolean) => {
        if (respuesta) {
          alert("Producto Actualizado")
          this.buscarProducto(this.indiceProductoDetalle);
          this.mostrarFormProducto = false;
        } else {
          alert("Error al Actualizar el Producto")
        }
      },
      error: () => {}
    })
  }

  regresar(): void {
    this.mostrarFormProducto = false;
  }

  verDetalle(indice: number): void {
    const fila = this.sales[indice];
    this.mostrarFormProducto = true;
    this.indiceProductoDetalle = indice;

    this.productoService.obtenerProductoCompleto(fila.codigo).subscribe({
      next: (respuesta: Producto) => {
        this.formProducto.patchValue({
          codigo_producto: respuesta.codigo_producto,
          nombre: respuesta.nombre,
          descripcion: respuesta.descripcion,
          categoria: respuesta.categoria,
          precio: respuesta.precio
        })
      },
      error: () => {}
    })
  }

  eliminarFila(indice: number): void {
    if (this.sales.length != 1) {
      this.sales.splice(indice, 1);
    }
  }

  verPerfil(): void {
    this.router.navigateByUrl("/actualizar-empleado");
  }

  cerrarSesion(): void {
    this.dataService.resetData();
    this.router.navigateByUrl("/inicio-sesion");
  }
}

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from 'src/app/data.service';
import { Producto } from 'src/entities/Producto';
import { ProductoParte } from 'src/entities/ProductoParte';
import { ControlProductoService } from 'src/services/ControlProductoService';
import { EmpleadoService } from 'src/services/EmpleadoService';
import { ProductoService } from 'src/services/ProductoService';

@Component({
  selector: 'app-vista-bodega',
  templateUrl: './vista-bodega.component.html',
  styleUrls: ['./vista-bodega.component.css']
})
export class VistaBodegaComponent implements OnInit {
  sales: {codigo: number, nombre: string, cantidad: number }[] = [{ codigo: 0, nombre: "", cantidad: 0 }];
  mostrarFormProducto: boolean = false;
  formProducto!: FormGroup;
  data: any;

  constructor(private controlProductoService: ControlProductoService,
              private empleadoService: EmpleadoService,
              private productoService: ProductoService,
              private formBuilder: FormBuilder,
              private dataService: DataService, 
              private router: Router) {}

  ngOnInit(): void {
    this.data = this.dataService.getData('rol');

    if (this.data != 4) {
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

    this.productoService.obtenerProductoPartes(fila.codigo).subscribe({
      next: (respuesta: ProductoParte) => {
        fila.nombre = respuesta.nombre; 
      },
      error: (error: any) => {
        fila.nombre = "";
        fila.codigo = 0;
        alert("Codigo Incorrecto");
      }
    })
  }

  verProductoNuevo(): void {
    this.mostrarFormProducto = true;
  }

  verIngresoProductos(): void {
    this.mostrarFormProducto = false;
  }

  ingresarProductos(): void {
    const idEmpleado = this.dataService.getData('usuario');

    this.empleadoService.obtenerSucursal(idEmpleado).subscribe({
      next: (respuesta: number) => {
        const ingresoData = {
          sucursal: respuesta,
          productos: this.sales
        };

        this.controlProductoService.ingresarProductos(ingresoData).subscribe({
          next: (respuesta: Boolean) => {
            if (respuesta) {
              alert("Productos Ingresados");
            } else {
              alert("Error, al Ingresar los Productos");
            }
            this.sales = [{codigo: 0, nombre: "", cantidad: 0 }];
          },
          error: () => {}
        });
      },
      error: () => {}
    })
  }

  guardarProducto(): void {
    const productoNuevo = this.formProducto.value as Producto;
    productoNuevo.codigo_producto = 1;

    console.log(productoNuevo)
    this.productoService.guardarProducto(productoNuevo).subscribe({
      next: (numero: number) => {
        alert("El Codigo del Producto es: " + numero);
        this.formProducto.reset();
        this.verIngresoProductos();
      },
      error: (error: any) => {
        alert("Error al Ingresar el Producto");
      }
    })
  }

  agregarFila(): void {
    this.sales.push({codigo: 0,  nombre: "", cantidad: 0 });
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

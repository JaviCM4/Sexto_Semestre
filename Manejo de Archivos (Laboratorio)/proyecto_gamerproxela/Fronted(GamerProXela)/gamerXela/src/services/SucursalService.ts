import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ClienteFrecuente } from "src/entities/inputs/ClienteFrecuente";
import { DetalleVenta } from "src/entities/inputs/DetalleVenta";
import { ProdcutoVenta } from "src/entities/inputs/ProductoVenta";
import { SucursalIngreso } from "src/entities/inputs/SucursalIngreso";
import { VentaPeriodo } from "src/entities/inputs/VentaPeriodo";

@Injectable({providedIn: "root"})
export class SucursalService {

    readonly DIRECCION_API= "http://localhost:8080/sucursales";

    constructor(private httpClient: HttpClient) {}

    public listaDeIngresosPorSucursal(): Observable<SucursalIngreso[]> {
        return this.httpClient.get<SucursalIngreso[]>(this.DIRECCION_API + "/sucursal");
    }

    public listaDeProductosMasVendidos(): Observable<ProdcutoVenta[]> {
        return this.httpClient.get<ProdcutoVenta[]>(this.DIRECCION_API + "/productos");
    }

    public listaDeClientesFrecuentes(): Observable<ClienteFrecuente[]> {
        return this.httpClient.get<ClienteFrecuente[]>(this.DIRECCION_API + "/clientes");
    }

    public listaDeVentasMasGrandesPorPeriodo(fechaInicio: string, fechaFinal: string): Observable<VentaPeriodo[]> {
        return this.httpClient.get<VentaPeriodo[]>(this.DIRECCION_API + "/venta/periodo/" + fechaInicio + "/" + fechaFinal);
    }

    public listaDeDescuentoVentaPeriodo(fechaInicio: string, fechaFinal: string): Observable<VentaPeriodo[]> {
        return this.httpClient.get<VentaPeriodo[]>(this.DIRECCION_API + "/descuento/periodo/" + fechaInicio + "/" + fechaFinal);
    }

    public listaDetalleVentasPeriodo(noVenta: number) : Observable<DetalleVenta[]> {
        return this.httpClient.get<DetalleVenta[]>(this.DIRECCION_API + "/detalle/" + noVenta);
    }
}
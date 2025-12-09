import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({providedIn: "root"})
export class VentaService {

    readonly DIRECCION_API= "http://localhost:8080/venta";

    constructor(private httpClient: HttpClient) {}

    public realizarVenta(ventaData: {sucursal: number, nombre: string, nit: number, idEmpleado: string, descuento: number, detalles: { codigo: number, precio: number, cantidad: number }[] }) : Observable <boolean> {
        return this.httpClient.post<boolean>(this.DIRECCION_API + "/realizar", ventaData);
    }
}
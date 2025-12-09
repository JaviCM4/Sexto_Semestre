import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Inventario } from "src/entities/Inventario";

@Injectable({providedIn: "root"})
export class ControlProductoService {

    readonly DIRECCION_API= "http://localhost:8080/control_productos";

    constructor(private httpClient: HttpClient) {}

    public consultarExistenciaProducto(idEmpleado: String, codigo: number): Observable<number> {
        return this.httpClient.get<number>(this.DIRECCION_API + "/consultar/" + idEmpleado + "/" + codigo);
    }

    public obtenerInventario(codigo: number, sucursal: number): Observable<Inventario> {
        return this.httpClient.get<Inventario>(this.DIRECCION_API + "/inventario/" + codigo + "/" + sucursal);
    }

    public ingresarProductos(ingresoData: {sucursal: number, productos: { codigo: number, cantidad: number }[] }) : Observable<Boolean> {
        return this.httpClient.post<Boolean>(this.DIRECCION_API + "/ingresar", ingresoData);
    }

    public aumentarDisponibilidadProductos(data: {sucursal: number, productos: { codigo: number, cantidad: number, pasillo: number }[] }) {
        return this.httpClient.post<Boolean>(this.DIRECCION_API + "/aumentar", data);
    }
}
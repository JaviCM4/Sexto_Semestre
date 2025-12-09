import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Producto } from "src/entities/Producto";
import { ProductoParte } from "src/entities/ProductoParte";

@Injectable({providedIn: "root"})
export class ProductoService {

    readonly DIRECCION_API= "http://localhost:8080/productos";

    constructor(private httpClient: HttpClient) {}

    public guardarProducto(producto: Producto): Observable<number> {
        return this.httpClient.post<number>(this.DIRECCION_API, producto);
    }

    public actualizarProducto(producto: Producto): Observable <Boolean> {
        return this.httpClient.put<Boolean>(this.DIRECCION_API, producto);
    }

    public obtenerPrecioProducto(codigoONombre: number): Observable<number> {
        return this.httpClient.get<number>(this.DIRECCION_API + "/precio/" + codigoONombre);
    }

    public obtenerProductoPartes(codigo: number): Observable<ProductoParte> {
        return this.httpClient.get<ProductoParte>(this.DIRECCION_API + "/partes/" + codigo);
    }

    public obtenerProductoCompleto(codigo: number): Observable<Producto> {
        return this.httpClient.get<Producto>(this.DIRECCION_API + "/completo/" + codigo);
    }

    /*
    public obtenerListaProductos(): Observable<Producto[]> {
        return this.httpClient.get<Producto[]>(this.DIRECCION_API);
    }
    */
}
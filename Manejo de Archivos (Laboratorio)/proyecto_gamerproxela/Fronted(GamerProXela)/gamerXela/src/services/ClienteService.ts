import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Cliente } from "src/entities/Cliente";

@Injectable({providedIn: "root"})
export class ClienteService {

    readonly DIRECCION_API= "http://localhost:8080/clientes";

    constructor(private httpClient: HttpClient) {}

    /* Métodos POST */
    public crearCliente(cliente: Cliente): Observable <Cliente> {
        return this.httpClient.post<Cliente>(this.DIRECCION_API, cliente);
    }

    public actualizarCliente(cliente: Cliente): Observable <Boolean> {
        return this.httpClient.put<Boolean>(this.DIRECCION_API, cliente);
    }

    /* Metodos GET */
    public obtenerPuntosCliente(nit: String): Observable <number> {
        return this.httpClient.get<number>(this.DIRECCION_API + "/obtenerPuntos/" + nit);
    }

    public descontarPuntos(nit: number, puntos: number): Observable <void> {
        return this.httpClient.get<void>(this.DIRECCION_API + "/descontarPuntos/" + nit + "/" + puntos);
    }

    public aumentarTarjeta(nit: String): Observable<void> {
        return this.httpClient.get<void>(this.DIRECCION_API + "/aumentarTarjeta/" + nit);
    }

    public obtenerTarjeta(nit: String): Observable<number> {
        return this.httpClient.get<number>(this.DIRECCION_API + "/tarjeta/" + nit);
    }

    public aumentarPuntosCliente(nit: number, pago: number) :  Observable <any> {
        return this.httpClient.get<any>(this.DIRECCION_API + "/puntos/" + nit + "/" + pago);
    }

    public verificarPagosAcumulados(nit: number) : Observable<Boolean> {
        return this.httpClient.get<Boolean>(this.DIRECCION_API + "/acumulados/" + nit);
    }

    public obtenerCliente(nit: number): Observable<Cliente> {
        return this.httpClient.get<Cliente>(this.DIRECCION_API + "/" + nit);
    }
}
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Credencial } from "src/entities/Credencial";
import { Empleado } from "src/entities/Empleado";
import { EmpleadoActivo } from "src/entities/EmpleadoActivo";
import { EmpleadoNuevo } from "src/entities/outputs/EmpleadoNuevo";

@Injectable({providedIn: "root"})
export class EmpleadoService {

    readonly DIRECCION_API= "http://localhost:8080/empleados";

    constructor(private httpClient: HttpClient) {}

    public guardarEmpleado(empledoNuevo: EmpleadoNuevo) : Observable <Boolean> {
        return this.httpClient.post<Boolean>(this.DIRECCION_API + "/guardar", empledoNuevo);
    }

    public verificarCredencialesEmpleado(credencial: Credencial) : Observable <EmpleadoActivo> {
        return this.httpClient.post<EmpleadoActivo>(this.DIRECCION_API + "/verificar", credencial);
    }

    public verificarAdmin(credencial: Credencial) : Observable <Boolean> {
        return this.httpClient.post<Boolean>(this.DIRECCION_API + "/verificar/admin", credencial);
    }

    public obtenerSucursal(idEmpleado: String): Observable<number> {
        return this.httpClient.get<number>(this.DIRECCION_API + "/sucursal/" + idEmpleado);
    }

    public obtenerEmpleado(idEmpleado: string) : Observable<Empleado> {
        return this.httpClient.get<Empleado>(this.DIRECCION_API + "/empleado/" + idEmpleado)
    }

    public actualizarEmpleado(empleado: Empleado) : Observable<void> {
        return this.httpClient.put<void>(this.DIRECCION_API, empleado)
    }
}
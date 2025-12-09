package com.example.backendgpx.inputs;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EmpleadoNuevo {

    private int sucursal;
    private String nombres;
    private String apellidos;
    private String correo;
    private int telefono;
    private String direccion;
    private int rol;

}

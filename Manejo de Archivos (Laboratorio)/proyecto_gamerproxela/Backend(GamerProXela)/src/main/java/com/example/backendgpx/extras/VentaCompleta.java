package com.example.backendgpx.extras;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class VentaCompleta {

    private Integer sucursal;
    private String nombre;
    private Integer nit;
    private String idEmpleado;
    private Integer descuento;
    private List<VentaFila> detalles;
}

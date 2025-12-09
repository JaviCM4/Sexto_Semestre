package com.example.backendgpx.extras;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class IngresoInventario {

    private int sucursal;
    private List<ProductoIngresoDos> productos;
}

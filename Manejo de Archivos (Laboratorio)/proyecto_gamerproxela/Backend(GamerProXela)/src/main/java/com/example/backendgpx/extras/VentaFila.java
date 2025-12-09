package com.example.backendgpx.extras;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class VentaFila {

    private Integer codigo;
    private Integer precio;
    private Integer cantidad;
}

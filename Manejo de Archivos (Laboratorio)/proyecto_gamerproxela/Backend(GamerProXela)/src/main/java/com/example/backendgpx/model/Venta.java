package com.example.backendgpx.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Entity
@Table(name = "ventas")
public class Venta {

    @Id
    private int noVenta;
    private String nombre;
    private int nit;
    private String idEmpleado;
    private int descuento;
    private Date fecha;
}

package com.example.backendgpx.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Entity
@Table(name = "empleados")
public class Empleado {

    @Id
    @Column(name = "id_empleado")
    private String idEmpleado;
    @Column(name = "no_sucursal")
    private int noSucursal;
    private String nombres;
    private String apellidos;
    private String correo;
    private int telefono;
    private String direccion;
    private String clave;
    private int rol;
}

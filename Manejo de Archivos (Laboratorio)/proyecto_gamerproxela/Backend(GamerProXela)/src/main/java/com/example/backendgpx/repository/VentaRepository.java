package com.example.backendgpx.repository;

import com.example.backendgpx.model.Venta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Date;

@Repository
public interface VentaRepository extends JpaRepository<Venta, Integer> {

    @Query(value = "SELECT gpx.guardar_venta(:sucursal, :nombre, :nit, :idEmpleado, :descuento, CAST(:detalles AS JSONB))", nativeQuery = true)
    Boolean realizarVentaRepository(
            @Param("sucursal") Integer sucursal,
            @Param("nombre") String nombre,
            @Param("nit") Integer nit,
            @Param("idEmpleado") String idEmpleado,
            @Param("descuento") Integer descuento,
            @Param("detalles") String detalles
    );
}

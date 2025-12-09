package com.example.backendgpx.repository;

import com.example.backendgpx.extras.Inventario;
import com.example.backendgpx.model.Cliente;
import com.example.backendgpx.model.ControlProducto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.query.Procedure;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ControlProductoRepository extends JpaRepository<ControlProducto, Integer> {

    @Query(value = "SELECT gpx.cantidad_producto_disponible(:idEmpleado, :codigo)", nativeQuery = true)
    Integer consultarExistenciasProductoRepository(@Param("idEmpleado") String idEmpleado, @Param("codigo") Integer codigo);

    @Query(value = "SELECT gpx.aumentar_productos_bodega(:sucursal, CAST(:productosJson AS JSONB))", nativeQuery = true)
    Boolean ingresarProductosBodegaRepository(@Param("sucursal") int sucursal, @Param("productosJson") String detalles);

    @Query(value = "SELECT * FROM gpx.vista_inventario WHERE codigo = :codigo AND sucursal = :sucursal", nativeQuery = true)
    Optional<Inventario> obtenerInventarioRepository(@Param("codigo") Integer codigo, @Param("sucursal") Integer sucursal);

    @Query(value = "SELECT gpx.aumentar_disponibilidad_productos(:sucursal, CAST(:productosJson AS JSONB))", nativeQuery = true)
    Boolean aumentarDisponibilidadProductosRepository(@Param("sucursal") Integer sucursal, @Param("productosJson") String detalles);

    // El @Param debe concidir con el metodo de la base de datos.
}

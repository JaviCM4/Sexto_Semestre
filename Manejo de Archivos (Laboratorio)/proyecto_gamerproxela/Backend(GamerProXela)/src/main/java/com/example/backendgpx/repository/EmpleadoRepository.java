package com.example.backendgpx.repository;

import com.example.backendgpx.model.Empleado;
import com.example.backendgpx.extras.EmpleadoActivo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmpleadoRepository extends JpaRepository<Empleado, String> {

    @Query(value = "SELECT * FROM gpx.obtenerEmpleadoActivo(:idEmpleado, :clave)", nativeQuery = true)
    Optional<EmpleadoActivo> verificarEmpleadoRepository(@Param("idEmpleado") String idEmpleado, @Param("clave") String clave);

    @Query(value = "SELECT gpx.datosAdminCorrectos(:idEmpleado, :clave, :cajero)", nativeQuery = true)
    Boolean verificarAdminRepository(@Param("idEmpleado") String idEmpleado, @Param("clave") String clave, @Param("cajero") String cajero);

    @Query(value = "SELECT gpx.obtener_sucursal(:idEmpleado)", nativeQuery = true)
    Integer obtenerSucursalRepository(@Param("idEmpleado") String idEmpleado);

    @Query(value = "SELECT gpx.guardar_empleado(:sucursal, :nombres, :apellidos, :correo, :telefono, :direccion, :rol)", nativeQuery = true)
    Boolean guardarEmpleado(@Param("sucursal") int sucursal,
                            @Param("nombres") String nombres,
                            @Param("apellidos") String apellidos,
                            @Param("correo") String correo,
                            @Param("telefono") int telefono,
                            @Param("direccion") String direccion,
                            @Param("rol") int rol);
}

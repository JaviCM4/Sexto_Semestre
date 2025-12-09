package com.example.backendgpx.repository;

import com.example.backendgpx.extras.ProductoParte;
import com.example.backendgpx.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Integer> {

    @Query(value = "SELECT gpx.guardar_producto(:nombre, :descripcion, :categoria, :precio)", nativeQuery = true)
    Integer guardarProductoController(@Param("nombre") String nombre,
                                      @Param("descripcion") String descripcion,
                                      @Param("categoria") String categoria,
                                      @Param("precio") Integer precio);

    @Query(value = "SELECT gpx.obtenerPrecioProducto(:codigo)", nativeQuery = true)
    Integer obtenerPrecioProducto(@Param("codigo") Integer codigo);

    @Query(value = "SELECT * FROM gpx.vista_producto_partes WHERE codigo = :codigo", nativeQuery = true)
    Optional<ProductoParte> obtenerProductoPartesRepository(@Param("codigo") Integer codigo);

    @Query(value = "SELECT * FROM gpx.vista_producto_completo WHERE codigo_producto = :codigo", nativeQuery = true)
    Optional<Producto> obtenerProductoCompletoRepository(@Param("codigo") Integer codigo);

    @Query(value = "SELECT gpx.actualizar_producto(:codigo, :nombre, :descripcion, :categoria, :precio)", nativeQuery = true)
    Boolean actualizarProductoRepository(@Param("codigo") Integer codigo, @Param("nombre") String nombre, @Param("descripcion") String descripcion, @Param("categoria") String categoria, @Param("precio") Integer precio);

    // Nuevas Implementaciones
    @Query(value = "SELECT * FROM gpx.productos WHERE nombre LIKE %:nombre%", nativeQuery = true)
    List<Producto> obtenerProductosPorNombreRepository(@Param("nombre") String nombre);

    @Query(value = "SELECT disponible FROM gpx.productos WHERE nombre", nativeQuery = true)
    Integer obtenerDisponibilidadProducto(@Param("codigo") Integer codigo);

}

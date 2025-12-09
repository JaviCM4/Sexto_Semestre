package com.example.backendgpx.service;

import com.example.backendgpx.extras.ProductoParte;
import com.example.backendgpx.model.Producto;
import com.example.backendgpx.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;

    @Autowired
    public ProductoService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public Integer guardarProductoService(Producto producto) {
        return productoRepository.guardarProductoController(producto.getNombre(),
                producto.getDescripcion(),
                producto.getCategoria(),
                producto.getPrecio());
    }

    public Boolean actualizarProductoService(Producto productoActualizado) {
        return productoRepository.actualizarProductoRepository(productoActualizado.getCodigo_producto(), productoActualizado.getNombre(), productoActualizado.getDescripcion(), productoActualizado.getCategoria(), productoActualizado.getPrecio());
    }

    public Integer obtenerPrecioProducto(Integer codigo) {
        return productoRepository.obtenerPrecioProducto(codigo);
    }

    public Optional<ProductoParte> obtenerProductoPartesService(Integer codigo) {
        return productoRepository.obtenerProductoPartesRepository(codigo);
    }

    public Optional<Producto> obtenerProductoCompletoService(Integer codigo) {
        return productoRepository.obtenerProductoCompletoRepository(codigo);
    }

    // Prueba
    public List<Producto> obtenerProductosPorNombreService(String nombre) {
        return productoRepository.obtenerProductosPorNombreRepository(nombre);
    }
}

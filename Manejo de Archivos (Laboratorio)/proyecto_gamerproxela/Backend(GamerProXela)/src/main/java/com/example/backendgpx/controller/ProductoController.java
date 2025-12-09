package com.example.backendgpx.controller;

import com.example.backendgpx.extras.ProductoParte;
import com.example.backendgpx.model.Producto;
import com.example.backendgpx.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/productos")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductoController {

    private ProductoService productoService;

    @Autowired
    public ProductoController(ProductoService productoService) {
        this.productoService = productoService;
    }

    @PostMapping
    public Integer guardarProductoController(@RequestBody Producto producto) {
        return productoService.guardarProductoService(producto);
    }

    @PutMapping
    public Boolean actualizarProducto(@RequestBody Producto producto) {
        return productoService.actualizarProductoService(producto);
    }

    @GetMapping("/precio/{codigo}")
    public Integer obtenerPrecio(@PathVariable int codigo) {
        return productoService.obtenerPrecioProducto(codigo);
    }

    @GetMapping("/completo/{codigo}")
    public ResponseEntity<Producto> obtenerProductoCompletoController(@PathVariable int codigo) {
        Optional<Producto> cliente = productoService.obtenerProductoCompletoService(codigo);
        return cliente.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/partes/{codigo}")
    public ResponseEntity<ProductoParte> obtenerProductoPartesController(@PathVariable int codigo) {
        Optional<ProductoParte> productoParte = productoService.obtenerProductoPartesService(codigo);
        return productoParte.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Prueba
    @GetMapping("/guia/{nombre}")
    public List<Producto> obtenerProductosPorNombreController(@PathVariable String nombre) {
        return productoService.obtenerProductosPorNombreService(nombre);
    }
}

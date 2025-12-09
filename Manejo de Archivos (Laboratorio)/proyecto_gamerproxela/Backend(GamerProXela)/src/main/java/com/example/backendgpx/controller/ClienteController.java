package com.example.backendgpx.controller;

import com.example.backendgpx.model.Cliente;
import com.example.backendgpx.service.ClienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;


@RestController
@RequestMapping(path="/clientes")
@CrossOrigin(origins = "http://localhost:4200")
public class ClienteController {

    private final ClienteService clienteService;

    @Autowired
    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @PostMapping
    public void nuevoClienteController(@RequestBody Cliente cliente) {
        this.clienteService.nuevoClienteService(cliente);
    }

    @PutMapping
    public Boolean actualizarClienteController(@RequestBody Cliente actualizarCliente) {
        return clienteService.actualizarClienteService(actualizarCliente);
    }

    @GetMapping("/obtenerPuntos/{nit}")
    public Integer obtenerPuntosController(@PathVariable int nit) {
        return clienteService.obtenerPuntosClienteService(nit);
    }

    @GetMapping("/descontarPuntos/{nit}/{puntos}")
    public void descontarPuntosController(@PathVariable int nit, @PathVariable int puntos) {
        clienteService.descontarPuntosClienteService(nit, puntos);
    }

    @GetMapping("/aumentarTarjeta/{nit}")
    public void incrementarTarjetaController(@PathVariable int nit) {
        clienteService.imcrementarTarjetaService(nit);
    }

    @GetMapping("/{nit}")
    public ResponseEntity<Cliente> obtenerClienteController(@PathVariable int nit) {
        Optional<Cliente> cliente = clienteService.obtenerClienteService(nit);
        return cliente.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/tarjeta/{nit}")
    public Integer obtenerTarjetaController(@PathVariable int nit) {
        return clienteService.obtenerTarjetaService(nit);
    }

    @GetMapping("/acumulados/{nit}")
    public Boolean verificarPagosAcumuladosController(@PathVariable int nit) {
        return clienteService.verificarPagosAcumuladosService(nit);
    }

    @GetMapping("/puntos/{nit}/{pago}")
    public ResponseEntity<Map<String, String>> aumentarPuntosCLientesController(@PathVariable int nit, @PathVariable int pago) {
        String resultado = clienteService.aumentarPuntosClienteService(nit, pago);
        Map<String, String> response = new HashMap<>();
        response.put("message", resultado);
        return ResponseEntity.ok(response);
    }
}

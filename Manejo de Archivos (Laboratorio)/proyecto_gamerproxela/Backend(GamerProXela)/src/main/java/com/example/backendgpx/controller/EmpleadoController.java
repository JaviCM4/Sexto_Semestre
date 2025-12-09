package com.example.backendgpx.controller;

import com.example.backendgpx.extras.Credencial;
import com.example.backendgpx.extras.EmpleadoActivo;
import com.example.backendgpx.inputs.EmpleadoNuevo;
import com.example.backendgpx.model.Empleado;
import com.example.backendgpx.service.EmpleadoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/empleados")
@CrossOrigin(origins = "http://localhost:4200")
public class EmpleadoController {

    private final EmpleadoService empleadoService;

    @Autowired
    public EmpleadoController(EmpleadoService empleadoService) {this.empleadoService = empleadoService;}

    @PostMapping("/verificar")
    public ResponseEntity<EmpleadoActivo> verificarEmpleadoController(@RequestBody Credencial request) {
        Optional<EmpleadoActivo> empleado = empleadoService.verificarEmpleadoService(request.getIdEmpleado(), request.getClave());
        return empleado.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/verificar/admin")
    public Boolean verificarAdminController(@RequestBody Credencial request) {
        return empleadoService.verificarAdminService(request.getIdEmpleado(), request.getClave(), request.getCajero());
    }

    @PostMapping("/guardar")
    public Boolean guardarEmpleadoController(@RequestBody EmpleadoNuevo empleadoNuevo) {
        return empleadoService.guardarEmpleadoService(empleadoNuevo);
    }

    @PutMapping
    public void actualizarEmpleadoController(@RequestBody Empleado empleadoActualizado) {
        empleadoService.actualizarEmpleadoService(empleadoActualizado);
    }

    @GetMapping("/sucursal/{idEmpleado}")
    public Integer obtenerSucursalController(@PathVariable String idEmpleado) {
        return empleadoService.obtenerSucursalService(idEmpleado);
    }

    @GetMapping("/empleado/{id}")
    public Optional<Empleado> obtenerEmpleadoController(@PathVariable String id) {
        return empleadoService.obtenerEmpleadoService(id);
    }
}   

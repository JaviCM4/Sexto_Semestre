package com.example.backendgpx.service;

import com.example.backendgpx.extras.EmpleadoActivo;
import com.example.backendgpx.inputs.EmpleadoNuevo;
import com.example.backendgpx.model.Empleado;
import com.example.backendgpx.repository.EmpleadoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class EmpleadoService {

    private final EmpleadoRepository empleadoRepository;

    @Autowired
    public EmpleadoService(EmpleadoRepository empleadoRepository) {
        this.empleadoRepository = empleadoRepository;
    }

    public Optional<Empleado> obtenerEmpleadoService(String id) {
        return empleadoRepository.findById(id);
    }

    public Optional<EmpleadoActivo> verificarEmpleadoService(String idEmpleado, String clave) {
        return empleadoRepository.verificarEmpleadoRepository(idEmpleado, clave);
    }

    public Boolean verificarAdminService(String idEmpleado, String clave, String cajero) {
        return empleadoRepository.verificarAdminRepository(idEmpleado, clave, cajero);
    }

    public Integer obtenerSucursalService(String idEmpleado) {
        return empleadoRepository.obtenerSucursalRepository(idEmpleado);
    }

    public Boolean guardarEmpleadoService(EmpleadoNuevo empleadoNuevo) {
        return empleadoRepository.guardarEmpleado(empleadoNuevo.getSucursal(), empleadoNuevo.getNombres(), empleadoNuevo.getApellidos(), empleadoNuevo.getCorreo(), empleadoNuevo.getTelefono(), empleadoNuevo.getDireccion(), empleadoNuevo.getRol());
    }

    public void actualizarEmpleadoService(Empleado empleadoActualizado) {
        Optional<Empleado> optionalEmpleado = empleadoRepository.findById(empleadoActualizado.getIdEmpleado());

        if (optionalEmpleado.isPresent()) {
            Empleado empleado = optionalEmpleado.get();

            empleado.setNombres(empleadoActualizado.getNombres());
            empleado.setApellidos(empleadoActualizado.getApellidos());
            empleado.setCorreo(empleadoActualizado.getCorreo());
            empleado.setTelefono(empleadoActualizado.getTelefono());
            empleado.setDireccion(empleadoActualizado.getDireccion());

            if (empleadoActualizado.getClave() != null) {
                empleado.setClave(empleadoActualizado.getClave());
            }
            empleadoRepository.save(empleado);
        }
    }
}

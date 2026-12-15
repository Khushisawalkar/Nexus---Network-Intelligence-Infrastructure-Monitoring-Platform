
package com.nexus.service;

import com.nexus.entity.Device;
import com.nexus.repository.DeviceRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;

    public DeviceService(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    // Register a new device
    public Device registerDevice(Device device) {

        if (deviceRepository.existsByIpAddress(device.getIpAddress())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Device with this IP address already exists"
            );
        }

        return deviceRepository.save(device);
    }

    // Get all registered devices
    public List<Device> getAllDevices() {
        return deviceRepository.findAll();
    }

    // Get device by ID
    public Device getDeviceById(Long id) {
        return deviceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Device not found"
                ));
    }

    // Delete a device
    public void deleteDevice(Long id) {
        Device device = getDeviceById(id);
        deviceRepository.delete(device);
    }
}

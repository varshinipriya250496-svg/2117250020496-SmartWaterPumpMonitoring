package com.smartwaterpump;

import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class WaterPumpController {

    @GetMapping("/status")
    public Map<String, Object> status() {
        // USB serial integration will be added in the next stage.
        // Until then, never display fabricated sensor or pump readings.
        return Map.of(
            "usbConnected", false,
            "temperature", "UNAVAILABLE",
            "vibration", "UNAVAILABLE",
            "relayStatus", "UNKNOWN",
            "pumpStatus", "UNKNOWN",
            "mode", "HARDWARE NOT CONNECTED",
            "alert", "ESP32 is not connected to this computer"
        );
    }
}

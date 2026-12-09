const API_BASE = ""; // Local Spring Boot API. Configure a secure hosted API URL when deployed.

function setUnavailable(message) {
  document.getElementById("temperature").textContent = "—";
  document.getElementById("vibration").textContent = "—";
  document.getElementById("pumpStatus").textContent = "UNKNOWN";
  document.getElementById("pumpStatus").style.color = "#8a9da4";
  document.getElementById("controlLabel").textContent = "Pump status unavailable";
  document.getElementById("toggleBtn").disabled = true;
  document.getElementById("toggleBtn").textContent = "Unavailable";
  document.getElementById("toggleBtn").classList.add("off");
  document.getElementById("alertText").textContent = message;
  document.getElementById("mode").textContent = "UNAVAILABLE";
  document.getElementById("apiStatus").textContent = "UNAVAILABLE";
  document.getElementById("usbStatus").textContent = "UNAVAILABLE";
  document.getElementById("relayStatus").textContent = "UNKNOWN";
  document.getElementById("updated").textContent = "No live connection";
}

function render(data) {
  const usbConnected = data.usbConnected === true;
  document.getElementById("temperature").textContent =
    typeof data.temperature === "number" ? data.temperature.toFixed(1) : "—";
  document.getElementById("vibration").textContent =
    typeof data.vibration === "number" ? data.vibration.toFixed(2) : "—";
  document.getElementById("pumpStatus").textContent = data.pumpStatus || "UNKNOWN";
  document.getElementById("pumpStatus").style.color =
    data.pumpStatus === "RUNNING" ? "#168c80" : "#8a9da4";
  document.getElementById("controlLabel").textContent = "Pump control unavailable";
  document.getElementById("toggleBtn").disabled = true;
  document.getElementById("toggleBtn").textContent = "Unavailable";
  document.getElementById("toggleBtn").classList.add("off");
  document.getElementById("alertText").textContent = data.alert || "No active hardware data";
  document.getElementById("mode").textContent = data.mode || "UNAVAILABLE";
  document.getElementById("apiStatus").textContent = "CONNECTED";
  document.getElementById("usbStatus").textContent = usbConnected ? "CONNECTED" : "UNAVAILABLE";
  document.getElementById("relayStatus").textContent = data.relayStatus || "UNKNOWN";
  document.getElementById("updated").textContent = "Updated " + new Date().toLocaleTimeString();
}

async function refresh() {
  try {
    const response = await fetch(`${API_BASE}/api/status`, { cache: "no-store" });
    if (!response.ok) throw new Error("Backend unavailable");
    render(await response.json());
  } catch (error) {
    setUnavailable("Backend unavailable. No live hardware data can be displayed.");
  }
}

refresh();
setInterval(refresh, 3000);

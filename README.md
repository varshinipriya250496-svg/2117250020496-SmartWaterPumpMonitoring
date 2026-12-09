# Smart Water Pump Monitoring System

Starter project for a Java + ESP32 water-pump monitoring dashboard.

## Requirements
- JDK 17 or later
- Eclipse IDE with Maven support
- Internet connection for Maven to download Spring Boot dependencies

## Import into Eclipse
1. Extract this ZIP file.
2. Open Eclipse.
3. Select **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `SmartWaterPumpMonitoring` folder.
5. Select `pom.xml`, then click **Finish**.
6. Wait for Maven dependencies to finish downloading.
7. Open `src/main/java/com/smartwaterpump/SmartWaterPumpApplication.java`.
8. Right-click the file → **Run As → Java Application** (or Spring Boot App if available).
9. Open `http://localhost:8080` in a browser.

## GitHub Pages dashboard
The static dashboard files are in `src/main/resources/static/`:
- `index.html`
- `style.css`
- `app.js`

For a GitHub Pages preview, create a GitHub repository and upload these three files to the repository root (not the whole Java project). In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub will show the website URL when deployment finishes.

Important: GitHub Pages hosts only static frontend files. It does not run the Java Spring Boot backend. Therefore, the public Pages link initially displays the dashboard design, but live API readings and pump controls need the Java backend hosted separately and its URL configured in `app.js`.

## Current starter behaviour
The backend returns demo sensor values and stores pump ON/OFF state in memory. No physical pump is controlled yet. Do not connect this starter control to real hardware until the ESP32, relay wiring, electrical ratings, and safe operating logic have been verified. The next development step is to replace demo readings with ESP32 sensor data and implement validated pump-control logic.

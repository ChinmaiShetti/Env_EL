/* =====================================================
   ESP8266 SMART ENVIRONMENT MONITOR
   ===================================================== */

#include <DHT.h>

/* -------- PIN DEFINITIONS -------- */
#define PIR_PIN   14   // D5 - Motion Sensor
#define LDR_PIN   12   // D6 - Light Sensor  
#define DHT_PIN   13   // D7 - Temperature & Humidity
#define MQ2_PIN   5    // D1 - Gas/Smoke Sensor
#define DHT_TYPE  DHT22

DHT dht(DHT_PIN, DHT_TYPE);

void setup() {
  Serial.begin(9600);
  delay(3000);   // allow boot messages to finish

  pinMode(PIR_PIN, INPUT);
  pinMode(LDR_PIN, INPUT);
  pinMode(MQ2_PIN, INPUT);

  dht.begin();

  Serial.println("SMART ENVIRONMENT MONITOR STARTED");
  Serial.println("----------------------------------");
}

void loop() {

  int motion = digitalRead(PIR_PIN);
  int lightState = digitalRead(LDR_PIN);
  int smokeState = digitalRead(MQ2_PIN);

  float humidity = dht.readHumidity();
  float temperature = dht.readTemperature();

  Serial.print("Motion: ");
  Serial.print(motion ? "YES" : "NO");

  Serial.print(" | Light: ");
  Serial.print(lightState ? "BRIGHT" : "DARK");

  if (isnan(humidity) || isnan(temperature)) {
    Serial.print(" | Temp/Humidity: ERROR");
  } else {
    Serial.print(" | Temp: ");
    Serial.print(temperature);
    Serial.print(" C");

    Serial.print(" | Humidity: ");
    Serial.print(humidity);
    Serial.print(" %");
  }

  Serial.print(" | Smoke: ");
  Serial.print(smokeState == LOW ? "DETECTED" : "SAFE");

  Serial.println();
  delay(2000);
}

/* =====================================================
   WIRING GUIDE
   =====================================================
   
   PIR SENSOR (Motion Detection)
   - VCC → 3.3V
   - GND → GND
   - OUT → D5 (GPIO 14)
   
   LDR SENSOR (Light Detection)  
   - One leg → 3.3V
   - Other leg → D6 (GPIO 12) + 10kΩ resistor to GND
   
   DHT22 SENSOR (Temperature & Humidity)
   - VCC → 3.3V (or 5V if available)
   - GND → GND
   - DATA → D7 (GPIO 13) + 10kΩ pull-up to VCC
   
   MQ2 SENSOR (Gas/Smoke Detection)
   - VCC → 5V (requires 5V!)
   - GND → GND  
   - DOUT → D1 (GPIO 5)
   
   =====================================================
   REQUIRED LIBRARIES (Arduino IDE)
   =====================================================
   
   1. DHT sensor library by Adafruit
      Sketch → Include Library → Manage Libraries
      Search "DHT sensor library" → Install
   
   2. Adafruit Unified Sensor
      (auto-installed with DHT library)
   
   ===================================================== */

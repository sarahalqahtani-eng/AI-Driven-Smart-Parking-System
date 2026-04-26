// ============================================================
// 📌 TEAM: IoT
// 📌 FILE: main.ino — كود الـ ESP32 الرئيسي
// ============================================================
// المهام:
//   1. كل 2 ثانية: يقرأ السنسور — لو في سيارة يكتب 'occupied'
//      في Supabase، لو ما في يكتب 'available'
//   2. كل 3 ثواني: يتفقد جدول gate_commands في Supabase
//      لو لقى أمر 'open' → يفتح الـ Servo ثم يحذف الأمر
//
// قبل الرفع:
//   - عبّي config.h بالقيم الصحيحة
//   - ثبّتي المكتبات من Arduino Library Manager (راجعي libraries.md)
//   - اختاري البورد: DOIT ESP32 DEVKIT V1
// ============================================================

#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <ESP32Servo.h>
#include "config.h"

Servo        gateServo;
unsigned long lastSensor = 0;
unsigned long lastGate   = 0;
String        lastStatus = "";

// ── اتصال WiFi ──────────────────────────────────────────────
void connectWifi() {
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting");
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.println("\nConnected: " + WiFi.localIP().toString());
}

// ── قراءة المسافة بالسنتيمتر ────────────────────────────────
float readDistance() {
  digitalWrite(TRIG_PIN, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long d = pulseIn(ECHO_PIN, HIGH, 30000);
  return d * 0.034 / 2.0;
}

// ── تحديث حالة الموقف في Supabase ───────────────────────────
void updateStatus(String status) {
  if (status == lastStatus) return; // ما تغير، ما نرسل
  HTTPClient http;
  String url = String(SUPABASE_URL) + "/rest/v1/parking_spots?id=eq." + SPOT_ID;
  http.begin(url);
  http.addHeader("Content-Type",  "application/json");
  http.addHeader("apikey",        SUPABASE_API_KEY);
  http.addHeader("Authorization", "Bearer " + String(SUPABASE_API_KEY));
  http.addHeader("Prefer",        "return=minimal");
  int code = http.PATCH("{\"status\":\"" + status + "\"}");
  if (code == 204) lastStatus = status;
  Serial.println("Status → " + status + " (" + code + ")");
  http.end();
}

// ── تفقد أوامر البوابة من Supabase ──────────────────────────
void checkGate() {
  HTTPClient http;
  String url = String(SUPABASE_URL)
    + "/rest/v1/gate_commands?spot_id=eq." + SPOT_ID
    + "&command=eq.open&limit=1";
  http.begin(url);
  http.addHeader("apikey",        SUPABASE_API_KEY);
  http.addHeader("Authorization", "Bearer " + String(SUPABASE_API_KEY));
  int code = http.GET();
  if (code == 200 && http.getString().length() > 2) {
    Serial.println("Gate command → opening!");
    openGate();
    deleteGateCommand();
  }
  http.end();
}

// ── حذف الأمر بعد التنفيذ ───────────────────────────────────
void deleteGateCommand() {
  HTTPClient http;
  String url = String(SUPABASE_URL)
    + "/rest/v1/gate_commands?spot_id=eq." + SPOT_ID + "&command=eq.open";
  http.begin(url);
  http.addHeader("apikey",        SUPABASE_API_KEY);
  http.addHeader("Authorization", "Bearer " + String(SUPABASE_API_KEY));
  http.sendRequest("DELETE");
  http.end();
}

// ── فتح البوابة ──────────────────────────────────────────────
void openGate() {
  gateServo.write(90); // افتح (TODO: عدّلي الزاوية حسب الـ Servo)
  delay(5000);         // اتركها مفتوحة 5 ثواني
  gateServo.write(0);  // أغلق
  Serial.println("Gate closed.");
}

// ── Setup ────────────────────────────────────────────────────
void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  gateServo.attach(SERVO_PIN);
  gateServo.write(0);
  connectWifi();
  Serial.println("ParkSense IoT ready — Spot " + String(SPOT_ID));
}

// ── Loop ─────────────────────────────────────────────────────
void loop() {
  unsigned long now = millis();

  if (now - lastSensor >= SENSOR_INTERVAL_MS) {
    lastSensor = now;
    float dist = readDistance();
    Serial.println("Distance: " + String(dist) + " cm");
    updateStatus(dist > 0 && dist < OCCUPIED_CM ? "occupied" : "available");
  }

  if (now - lastGate >= GATE_POLL_INTERVAL_MS) {
    lastGate = now;
    checkGate();
  }
}

// ============================================================
// 📌 TEAM: IoT
// 📌 FILE: config.h — إعدادات الـ ESP32
// ============================================================
// TODO (IoT): غيّري كل القيم أدناه قبل رفع الكود على الـ ESP32
// ============================================================

// WiFi
#define WIFI_SSID     "اسم-الشبكة"
#define WIFI_PASSWORD "كلمة-المرور"

// Supabase
// supabase.com → مشروعك → Settings → API
#define SUPABASE_URL     "https://your-project.supabase.co"
#define SUPABASE_API_KEY "your-anon-key-here"

// رقم الموقف المسؤولة عنه هذه الوحدة (يجب يطابق id في Supabase)
#define SPOT_ID 1

// أرقام الـ Pins
#define TRIG_PIN  5    // Ultrasonic TRIG
#define ECHO_PIN  18   // Ultrasonic ECHO
#define SERVO_PIN 13   // Servo Motor Signal

// مسافة الكشف بالسنتيمتر — أقل من هذا = موقف مشغول
#define OCCUPIED_CM 30

// فترات الفحص
#define SENSOR_INTERVAL_MS 2000   // فحص السنسور كل 2 ثانية
#define GATE_POLL_INTERVAL_MS 3000 // تفقد أوامر البوابة كل 3 ثواني

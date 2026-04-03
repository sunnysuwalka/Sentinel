
// Cameras
import indoorCameraPlus from "../assets/Product_Images/indoor camera plus.png"
import SentinelMiniCam from "../assets/Product_Images/Sentinel Mini Cam.png"
import SentinelXOutdoor from "../assets/Product_Images/Sentinel X Outdoor Camera.png"
import SentinelPTZCamera from "../assets/Product_Images/Sentinel PTZ Camera.png"
import SentinelDome from "../assets/Product_Images/Sentinel CCTV.png"

// Sensors
import SentinelMotionSensor from "../assets/Product_Images/Sentinel Motion Sensor.png"
import SentinelGlassBreakSensor from "../assets/Product_Images/Sentinel Glass Break Sensor.png"
import SentinelDoorSensor from "../assets/Product_Images/Sentinel Door Sensor.png"
import SentinelDoorXPlus from "../assets/Product_Images/Sentinel Door Sensor XPlus.png"
import SentinelAlarm from "../assets/Product_Images/Sentinel Alarm Speaker.png"

// Accessories
import SentinelHomeHub from "../assets/Product_Images/Sentinel Home Hub Base Station.png"
import SentinelBatteryBackup from "../assets/Product_Images/Sentinel Battery Backup.png"
import SentinelSmartPlug from "../assets/Product_Images/Sentinel Smart Plug.png"
import SentinelRangeExtender from "../assets/Product_Images/Sentinel Range Extender.png"
import SentinelTouchPanel from "../assets/Product_Images/Sentinel Touch Panel.png"

export const products = [

/* ---------------- Cameras ---------------- */

{
    id: 1,
    name: "Sentinel Indoor Camera Plus",
    category: "Cameras",
    price: 4999,
    image: indoorCameraPlus,
    description: "HD Camera with Crystal Clear Vision",
    feature: ["1080p HD","Night Vision","AI Detection","Cloud Storage"],
    quantity: 25,
},

{
    id: 2,
    name: "Sentinel Mini Cam",
    category: "Cameras",
    price: 3499,
    image: SentinelMiniCam,
    description: "Compact Camera for Discreet Monitoring",
    feature: ["Mini Size", "Mobile View","Motion Detection"],
    quantity: 0,
},

{
    id: 3,
    name: "Sentinel X Outdoor Camera",
    category: "Cameras",
    price: 6499,
    image: SentinelXOutdoor,
    description: "Built for Extreme Security",
    feature: ["IP67","Night Vision","Durable"],
    quantity: 18,
},

{
    id: 4,
    name: "Sentinel PTZ Pro",
    category: "Cameras",
    price: 9999,
    image: SentinelPTZCamera,
    description: "Advanced Camera with PTZ Tracking",
    feature: ["Mini Size", "Mobile View","Motion Detection"],
    quantity: 7,
},

{
    id: 5,
    name: "Sentinel Dome Cam",
    category: "Cameras",
    price: 5499,
    image: SentinelDome,
    description: "Dome Cam for Offices",
    feature: ["Wide Angle","Vandal Proof","24/7 Recording"],
    quantity: 12,
},

/* ---------------- Sensors ---------------- */

{
    id: 6,
    name: "Sentinel Motion Sensor",
    category: "Sensors",
    price: 1299,
    image: SentinelMotionSensor,
    description: "Detects Movement Instantly",
    feature: ["Instant Alerts", "Wireless","Easy Install"],
    quantity: 34,
},

{
    id: 7,
    name: "Sentinel Door Sensor",
    category: "Sensors",
    price: 999,
    image: SentinelDoorSensor,
    description: "Monitors doors and windows.",
    features: ["Magnetic Detection", "Mobile Alerts"],
    quantity: 0,
},

{
    id: 8,
    name: "Sentinel Door X Plus",
    category: "Sensors",
    price: 1199,
    image: SentinelDoorXPlus,
    description: "Monitors doors and windows.",
    features: ["Magnetic Detection", "Mobile Alerts","High Accuracy"],
    quantity: 21,
},

{
    id: 9,
    name: "Sentinel Glass Break Sensor",
    category: "Sensors",
    price: 1499,
    image: SentinelGlassBreakSensor,
    description: "Detects glass break instantly.",
    features: ["High Accuracy", "Wireless"],
    quantity: 9,
},

{
    id: 10,
    name: "Sentinel Siren Alarm",
    category: "Sensors",
    price: 1999,
    image: SentinelAlarm,
    description: "Loud alarm to scare intruders.",
    features: ["110dB", "Wireless"],
    quantity: 15,
},

/* ---------------- Accessories ---------------- */

{
    id: 11,
    name: "Sentinel Home Hub",
    category: "Accessories",
    price: 3999,
    image: SentinelHomeHub,
    description: "Central brain of your Sentinel system.",
    features: ["All Device Control", "App Sync"],
    quantity: 40,
},

{
    id: 12,
    name: "Sentinel Touch Panel",
    category: "Accessories",
    price: 5999,
    image: SentinelTouchPanel,
    description: "Smart touch control panel.",
    features: ["Touch Display", "Quick Access"],
    quantity: 3,
},

{
    id: 13,
    name: "Sentinel Smart Plug",
    category: "Accessories",
    price: 1199,
    image: SentinelSmartPlug,
    description: "Control appliances remotely.",
    features: ["Energy Monitor", "Remote Control"],
    quantity: 27,
},

{
    id: 14,
    name: "Sentinel Battery Pack",
    category: "Accessories",
    price: 2499,
    image: SentinelBatteryBackup,
    description: "Backup power for your devices.",
    features: ["Long Backup", "Fast Charging"],
    quantity: 11,
},

{
    id: 15,
    name: "Sentinel Range Extender",
    category: "Accessories",
    price: 2299,
    image: SentinelRangeExtender,
    description: "Boost wireless coverage.",
    features: ["Extended Range", "Stable Connection"],
    quantity: 6,
},

];




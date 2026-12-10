export const site = {
  brand: "Remote for Samsung TV",
  shortBrand: "Samsung TV Remote",
  email: "labi@smilelabs.store",
  operator: "THE SMILE LAB LIMITED",
  address: "156 Barrett Road, Whalers Gate, New Plymouth, 4310, New Zealand",
  copyright: "© 2026 THE SMILE LAB LIMITED",
  disclaimer:
    "Independently developed, operated, and distributed by THE SMILE LAB LIMITED under a Brand and Trademark Use Authorization Agreement with Samsung Electronics Co., Ltd. Samsung and related trademarks remain the property of Samsung Electronics Co., Ltd.",
};

export const app = {
  id: "6621275941",
  url: "https://apps.apple.com/app/id6621275941",
  minIOS: "iOS 18.6",
  category: "Utilities",
  rating: "4.4",
  ratingCount: "563",
  languages: "33",
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "App", to: "/app" },
  { label: "About", to: "/about" },
  { label: "Support", to: "/support" },
  { label: "Contact", to: "/contact" },
] as const;

export const hero = {
  title: "Remote for Samsung TV",
  subtitle:
    "Control your compatible Samsung TV from iPhone over local Wi-Fi with tactile remote buttons, touchpad navigation, keypad, voice commands, and media casting.",
  cta: "Download on App Store",
};

export const introStatement =
  "Remote for Samsung TV turns your iPhone into a fast, intuitive controller for compatible Samsung televisions. Adjust volume, switch channels, swipe through menus, and cast photos or videos on your home network.";

export const factCards = [
  { value: "4.4 ★", label: "App Store Rating" },
  { value: "563", label: "User Ratings" },
  { value: "33", label: "Supported Languages" },
  { value: "iOS 18.6+", label: "iPhone & iPad" },
] as const;

export const featureRows = [
  {
    id: "remote",
    title: "Full Remote Control",
    body: "Power, volume, channel rockers, directional pad, playback controls, mute, home, back, and color keys arranged in a familiar layout.",
    image: "/images/screen-remote.webp",
    alt: "Remote for Samsung TV main remote control screen",
  },
  {
    id: "touchpad",
    title: "Touchpad & Keyboard",
    body: "Switch to the swipe touchpad for smooth menu browsing and use your iPhone keyboard when searching titles or entering text on your TV.",
    image: "/images/screen-touchpad.webp",
    alt: "Remote for Samsung TV swipe touchpad screen",
  },
  {
    id: "numpad",
    title: "Channel Keypad",
    body: "Jump straight to any channel with a dedicated 0–9 number pad while keeping volume, source, home, and color shortcuts within thumb reach.",
    image: "/images/screen-numpad.webp",
    alt: "Remote for Samsung TV numeric channel keypad screen",
  },
  {
    id: "connect",
    title: "Quick Wi-Fi Discovery",
    body: "Automatically finds compatible Samsung televisions on the same local Wi-Fi network so you can pick your TV and start controlling it right away.",
    image: "/images/screen-connect.webp",
    alt: "Remote for Samsung TV device discovery list screen",
  },
] as const;

export const bento = {
  heading: "Built for everyday living-room control.",
  leftTop: {
    title: "Voice Commands & Widgets",
    body: "Use voice commands for hands-free TV control and add home screen widgets for quick access without opening the full app.",
  },
  leftBottom: {
    title: "Local Wi-Fi Control",
    body: "Device discovery and remote commands travel over your local Wi-Fi network. No proprietary cloud backend stores your remote activity or personal media.",
  },
  rightTall: {
    title: "Cast Photos & Videos",
    body: "Select photos or videos from your library and cast them directly to your connected Samsung TV over local Wi-Fi.",
    image: "/images/screen-mirror.webp",
    alt: "Remote for Samsung TV media library casting screen",
  },
} as const;

export const appTabs = [
  {
    id: "remote",
    label: "Remote",
    title: "Complete Remote Layout",
    body: "Manage power, volume, channels, source input, playback, and directional navigation from a single ergonomic screen.",
    image: "/images/screen-remote.webp",
    alt: "Remote for Samsung TV D-pad layout",
  },
  {
    id: "touchpad",
    label: "Touchpad",
    title: "Smooth Gesture Browsing",
    body: "Swipe across the touchpad to move smoothly through menus and streaming shelves on your Samsung TV.",
    image: "/images/screen-touchpad.webp",
    alt: "Remote for Samsung TV touchpad mode",
  },
  {
    id: "numpad",
    label: "Keypad",
    title: "Direct Channel Entry",
    body: "Enter channel numbers directly with large, easy-to-tap 0–9 keys and instant backspace.",
    image: "/images/screen-numpad.webp",
    alt: "Remote for Samsung TV channel keypad",
  },
  {
    id: "connect",
    label: "Connect",
    title: "Automatic TV Discovery",
    body: "Scan your local Wi-Fi network to find available Samsung TVs and switch between rooms in a tap.",
    image: "/images/screen-connect.webp",
    alt: "Remote for Samsung TV Wi-Fi connection sheet",
  },
  {
    id: "mirror",
    label: "Mirror",
    title: "Cast Media Library",
    body: "Choose photos or videos from your iPhone library and cast them straight to your TV screen.",
    image: "/images/screen-mirror.webp",
    alt: "Remote for Samsung TV media casting screen",
  },
] as const;

export const faq = [
  {
    q: "How do I connect my iPhone to my Samsung TV?",
    a: "Make sure your Samsung TV is turned on and both your iPhone and TV are connected to the same Wi-Fi network. Open the app, allow Local Network access when prompted, and select your television from the device list.",
  },
  {
    q: "Why is my TV not appearing in the device list?",
    a: "Confirm that your iPhone and Samsung TV share the exact same Wi-Fi band or router, that Local Network permission is enabled in iOS Settings for Remote for Samsung TV, and tap Refresh to scan again.",
  },
  {
    q: "Which iOS devices are supported?",
    a: "Remote for Samsung TV requires iOS 18.6 or later and works on compatible iPhone and iPad models.",
  },
  {
    q: "Does the app support touchpad navigation, voice control, and widgets?",
    a: "Yes. You can switch between the directional pad, swipe touchpad, and number keypad, use voice commands, and add home screen widgets for quick controls. Availability of specific features can depend on your TV model and firmware.",
  },
  {
    q: "Can I cast photos and videos from my iPhone to the TV?",
    a: "Yes. Open the Mirror tab to choose photos or videos from your library and cast them over your local network. You stay in control of which photos or videos the app can access through iOS permissions.",
  },
  {
    q: "How can I reach customer support?",
    a: "Email our team directly at labi@smilelabs.store with your Samsung TV model and iOS version, and we will help troubleshoot your setup.",
  },
] as const;

export const about = {
  title: "About THE SMILE LAB LIMITED",
  lead: "THE SMILE LAB LIMITED develops and operates Remote for Samsung TV from New Plymouth, New Zealand.",
  paragraphs: [
    "We build focused utility software for Apple devices that makes everyday home entertainment simpler. Remote for Samsung TV brings full remote controls, touchpad navigation, keyboard input, voice commands, home screen widgets, and local media casting into one clean iPhone interface.",
    "THE SMILE LAB LIMITED has entered into a Brand and Trademark Use Authorization Agreement with Samsung Electronics Co., Ltd., dated November 2, 2026, authorizing the use of the Samsung name and related trademarks in connection with the App and its distribution through the Apple App Store.",
    "The App is independently developed, operated, maintained, and supported by THE SMILE LAB LIMITED. All customer support inquiries and privacy requests are handled directly by our team at labi@smilelabs.store.",
  ],
};

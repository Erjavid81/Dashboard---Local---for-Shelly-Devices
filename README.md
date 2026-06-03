# ⚡ Shelly Hub — Local Dashboard for Shelly Devices

An elegant, 100% offline local dashboard to manage all your Shelly devices without needing to remember their IP addresses.

![Shelly Hub Dashboard](https://raw.githubusercontent.com/shelly-hub/shelly-hub/main/images/preview.png)
*(Note: Please add a preview screenshot of your dashboard here for the challenge)*

---

## 🏆 Shelly Smart Home Challenge 2026

This project was created for the **Shelly Smart Home Challenge 2026** in the category *Solve the problem*.

### ❓ The Problem
When you have many Shelly devices in your house, it's impossible to remember the local IP address of each one to access their web configuration interface (which is often faster and more powerful than the app for advanced local configuration). Usually, you end up searching your router's client list or using a network scanner just to find the IP of a specific roller shutter or relay.

### 💡 The Solution
**Shelly Hub**: A single, offline HTML page that gathers all your devices, categorizes them by function, and lets you access the web interface of any Shelly with a single click. It's an instant "address book" for your smart home, completely self-hosted, without needing a backend server or a cloud connection.

### ⚙️ How Shelly made it possible
Shelly devices are incredible because they have a built-in web server and open local APIs. Because of this architecture, it is possible to bypass the cloud entirely and interact with them directly via their local IP. The Shelly app allows easily setting a Static IP for each device, which is the foundational block that makes this local dashboard so fast and reliable.

### 📸 Installation & Setup

> **[IT] GUIDA PER GLI SCREENSHOT DELLA CHALLENGE**
> Per partecipare alla sfida, devi fare **due screenshot**:
> 1. Apri `index-example.html` (o `index.html` dopo aver aggiunto i tuoi device veri) e fai uno screenshot alla dashboard principale piena di device.
> 2. Clicca su "Add Device" e fai uno screenshot alla pagina in cui si inseriscono i dati.
> Questi due screenshot andranno caricati direttamente sul forum Shelly Community quando crei il tuo post, e aggiunti nella tua cartella su GitHub (sovrascrivendo l'eventuale `images/preview.png`).

1. **Set Static IPs:** Set a static IP for your Shelly devices (either via the Shelly app, the device's web UI, or via DHCP reservation on your router).
2. **Download Shelly Hub:** Clone or download this repository.
3. **Open the Dashboard:** Just double-click on `index.html`. It runs directly in your browser.
4. **Configure Devices:** Click on "Add Device" in the dashboard, fill out the form, and click **Save Device**. The device is instantly saved in your browser's memory (`localStorage`). No coding required!

---

## 🚀 Quick Start (For Users)

### 1. Download and Open
You don't need a server or installation. Simply open `index.html` in any web browser.
*(Want to see a demo first? Open `index-example.html` to see how it looks with dummy data!)*

### 2. Configure your devices
You don't need to write any code! Simply open the dashboard, go to the **Add Device** page, and enter your device details. 

The application uses your browser's `localStorage` to save your devices instantly. This means everything stays local on your machine, 100% private, and works completely offline.

### 3. Add images
We provide a handy `download_images.ps1` script (for Windows) that will automatically download the official Shelly product images from the web directly into your `images/` folder, or generate nice colorful placeholders if you are offline!
*(Note: Official product images are property of Shelly Group).*

### 4. Languages
The dashboard supports English, Italian, German, Spanish, and French. You can switch language directly from the top right corner of the dashboard!

---

## 📂 File Structure

```
shelly-hub/
├── index.html            ← Main Dashboard
├── add-device.html       ← Page to generate device code
├── translations.js       ← Multi-language dictionaries
├── devices.js            ← ⭐ CONFIGURE YOUR DEVICES HERE (Empty template)
├── devices-example.js    ← Example data (used by index-example.html)
├── index-example.html    ← Demo dashboard
├── README.md             ← This guide
└── images/               ← Add your device images here
```

---

## ✨ Features

- 🏠 **Categorized Dashboard** — devices grouped by function
- 🔍 **Search** — by name, room, model, or IP
- ⚡ **Direct Access** — click on the device → opens its web interface
- 🌍 **Multi-language** — EN, IT, DE, ES, FR support out of the box
- 📱 **Grid / List view** — preference saved in the browser
- ➕ **Configuration Form** — easily generate the code to copy into `devices.js`
- 🎨 **Shelly Theme** — inspired by the brand's visual identity
- 💻 **100% Offline** — no external dependencies (except Google Fonts)

---

*Created with ❤️ for the Shelly Community*

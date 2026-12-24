# JTV Go
<h1 align="center">
  <br>
  <a href="#">
    <img src="pic/ic_launcher_alias2.webp" alt="JTV Go Icon" width="200">
  </a>
  <br>
  📺 JTV Go
  <br>
</h1>

<p align="center">Enjoy streaming and optimal performance!</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.0.5-blue" alt="Version">
  <img src="https://img.shields.io/badge/build-beta-FF8135" alt="Build Status">
  <img src="https://img.shields.io/badge/license-Proprietary%20%C2%B7%20All%20Rights%20Reserved-red" alt="License">
</p>

<table>
  <tr>
  </tr>
</table>


---
---

### 📥 Installation

1. **Download the APK**: Grab the latest release
   <!--  from the [releases page](https://github.com/atanuroy22/jiotv_go_app/releases/latest). -->

   <p align="center">
     <a href="https://github.com/atanuroy22/jiotv_go_app/releases/latest" style="text-decoration:none;">
       <img src="https://img.shields.io/badge/Click%20Here%20to%20Download-TV%20%26%20Mobile-2ea44f?style=for-the-badge&logo=android&logoColor=white" alt="Download APK" style="border-radius:16px; box-shadow:0 4px 16px #2ea44f; margin:16px 0; width:320px; height:70px;">
     </a>
     <br>
     <span style="font-size:1.3em; color:#2ea44f; font-weight:bold; letter-spacing:1px;">
       <!-- <img src="https://img.icons8.com/ios-filled/50/2ea44f/tv.png" alt="TV Icon" height="24" style="vertical-align:middle; margin-right:6px;">
       <img src="https://img.icons8.com/ios-filled/50/2ea44f/iphone.png" alt="Mobile Icon" height="24" style="vertical-align:middle; margin-right:6px;"> -->
       TV & Mobile Friendly
     </span>
   </p>

2. **Pick your edition** — there have two versions:

   | APK | Contains | Notes |
   |---|---|---|
   | `Jtv Go-universal-<version>.apk` | Jiotv_go_app features | For every Android Mobile & TV. |

---

## Install on LG webOS TV (`.ipk`)
1. On your LG TV, install **Developer Mode** from LG Content Store, sign in, enable **Dev Mode Status** & **Key Server**, and reboot.
2. On your PC, install **webOS Dev Manager** (recommended) or `@webos-tools/cli`.
3. Connect to your TV's IP address using the Key Server passphrase.
4. Install the downloaded `com.jtvgo.tv.webos_*.ipk` file directly onto the TV.

## Install on Samsung Tizen TV (`.wgt`)

### Step 1: Enable Developer Mode on Samsung TV (Free)
1. Open **Apps** on your Samsung TV.
2. Press **`1 2 3 4 5`** on the remote.
3. Turn **Developer Mode ON**.
4. Enter the Wi-Fi IP address of your **PC** (or **Android phone** if using Option B).
5. Hold the **Power** button for 3–5 seconds to reboot the TV.

---

### Step 2A: Install from Android Phone — Easiest, No PC (`Apps2Samsung`)
For **2020+ Samsung TVs**, no computer is required:
1. On your phone (same Wi-Fi as TV), install **[Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung)**.
2. Download `com.jtvgo.tv.tizen.wgt` from the **`tv-latest`** GitHub Release to your phone.
3. Open **Apps2Samsung**, connect to your TV's IP address (**Settings → General → Network → Network Status**).
4. Pick the downloaded `.wgt` file and tap **Install**.
5. Launch **JTV Go** from the TV's app list. *(Keep Developer Mode ON or the TV removes sideloaded apps.)*
> **Note:** Apps2Samsung is a third-party open-source tool. DRM/encrypted channels may be untested on some Tizen models.

---

### Step 2B: Free PC Signing & Install (Alternative / Older TVs)
You only need a **free Samsung Account** — no paid license is required.
1. Download & install **Tizen Studio** (free): https://developer.tizen.org/development/tizen-studio/download
2. Open **Package Manager** → install:
   - **Main SDK** → `Tizen SDK Tools`
   - **Extension SDK** → `TV Extensions` & **`Samsung Certificate Extension`**
3. Open **Certificate Manager** → click **`+`** → **Samsung** → **TV**:
   - Create an **Author Certificate** (sign in with your free Samsung Account).
   - Create a **Distributor Certificate** (Privilege: `Public`), and add your TV's **DUID** (`sdb connect <TV_IP>:26101` → `sdb shell 0 getduid`).
4. Sign and install `com.jtvgo.tv.tizen.wgt`:
   ```bash
   tizen package -t wgt -s <YOUR_PROFILE_NAME> -o signed/ -- com.jtvgo.tv.tizen.wgt
   sdb connect <TV_IP>:26101
   tizen install -n signed/com.jtvgo.tv.tizen.wgt -t <DEVICE_NAME>
   ```

*(Alternative Android CLI: if you prefer not to use Apps2Samsung, you can also push a signed `.wgt` via Termux + `sdb install /sdcard/Download/com.jtvgo.tv.tizen.wgt`. iPhone cannot sideload `.wgt` directly — use Android or PC.)*

---
### ⚖️ Disclaimer

This project is provided strictly for **educational, research, and personal
learning purposes only**. It does **not** host, store, or distribute any audio,
video, or copyrighted media. All streams, links, and data it references are
**publicly and freely available elsewhere on the internet** — this project only
demonstrates how such publicly available sources can be accessed.

It is **not affiliated with, endorsed by, or sponsored by** any content provider,
broadcaster, or trademark holder. All trademarks and content belong to their
respective owners. The author does **not** encourage or condone any unauthorized
or illegal use; users are solely responsible for complying with all applicable
laws and any third-party terms of service. The software is provided "AS IS",
without warranty of any kind, and the author accepts no liability for misuse.

---

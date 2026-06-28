# 🌌 Project #2: Gravity Sim

A beautiful, minimalistic 2D physics sandbox built with vanilla JavaScript and HTML5 Canvas. Watch particles orbit, slingshot, or violently collapse into chaotic clusters under the laws of simulated Newtonian gravity.

---

## 🪐 The "Planet Formation" Twist

Unlike standard gravity simulators where particles phase through each other or bounce elastically, this sandbox simulates basic planet formation. 

* **Organic Merging:** When two bodies touch, they instantly merge into a single larger body.
* **Conservation of Mass:** The new body's mass is the exact sum of the two colliding bodies.
* **Conservation of Momentum:** Trajectories adjust realistically upon impact based on the mass and velocity of both objects before impact.
* **Scale Dynamics:** Particle volume scales realistically with mass using the formula `radius = mass^(1/3) * 4`.

---

## 🎮 Controls & User Flow

| Action | Control | Visual Feedback |
| :--- | :--- | :--- |
| **Spawn Particle** | `Left-Click` | Creates a mobile particle with random mass, color-coded by size. |
| **Anchor Fixed Sun** | `Shift + Left-Click` | Spawns a massive, immobile deep-pink gravity well. |
| **Reset Simulation**| `R` Key | Wipes the board and spawns 4–5 new starting particles. |
| **Toggle Trails** | `T` Key | Toggles glowing visual ghost trails on or off. |

* **Endless Chaos:** Screen edges wrap around (teleporting particles to the opposite side) ensuring objects never escape the simulation space.

---

## 🎨 Visual Vibe

* **Deep Space:** Set against a deep `#05050c` cosmic void background.
* **Neon Aesthetics:** Glowing particles drawn using radial color gradients.
* **Color-Coded Mass:** * 🔹 **Cyan:** Small, lightweight particles.
    * 🔮 **Purple:** Medium-mass celestial bodies.
    * 🔸 **Orange:** Massive, fast-growing planets.
    * 💖 **Pink:** Heavy, anchored Suns.

---

## 🛠️ Project Structure

If using the modular approach, ensure your local directory looks like this:

```
gravity-sim/
│
├── index.html         # Single page with canvas & UI overlay
├── styles/
│   └── main.css       # Fullscreen layout, dark theme, neon styles
└── scripts/
    ├── app.js         # Loop engine, canvas configuration, event tracking
    ├── ball.js        # Ball class, state updates, screen wrapping
    ├── physics.js     # Gravitational force calculations (Euler integration)
    ├── collisions.js  # Momentum conservation and absorption logic
    └── render.js      # Canvas gradient rendering and trail drawing
```
## 🚀 How to Run Locally

Because this project utilizes modern JavaScript native modules, opening `index.html` directly via double-click will trigger browser security rules (CORS errors). You must host it via a local development server.

### Option A: VS Code Live Server (Recommended)
1. Open the `gravity-sim` folder inside Visual Studio Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Click **Go Live** in the bottom right corner of the window.

### Option B: Python Server
1. Open your terminal in the project directory and run:
```
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

### Option C: Node.js
Run the following in your project terminal:

```
npx serve .
```

## 🧬 Physics Breakdown

* **Euler Integration:** Velocity and positions are calculated step-by-step each frame based on instantaneous acceleration.
* **Gravitational Pull:** The classic Newtonian attraction formula $F = \frac{G \cdot m_1 \cdot m_2}{r^2}$ determines acceleration, using a tiny softening factor to prevent infinite velocity calculations during close clipping encounters.

---

## 👤 Author Information

* **Name:** Affan Adil
* **GitHub:** [https://github.com/affan675](https://github.com/affan675)
* **E-mail:** [affanadil119@gmail.com](mailto:affanadil119@gmail.com)
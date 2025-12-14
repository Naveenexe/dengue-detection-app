# DengueDetect

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A privacy-focused web application for Dengue fever screening using Complete Blood Count (CBC) data. The machine learning model runs entirely in the browser—no data is ever sent to a server.

---

## Features

- **Client-Side ML Inference**: Powered by `onnxruntime-web` for instant, private predictions
- **Pre-trained ONNX Model**: Random Forest classifier trained on clinical CBC data
- **Modern UI**: Built with React, Vite, Tailwind CSS, and Framer Motion
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Visuals**: 3D tilt cards, particle backgrounds, and smooth animations

---

## Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS v4, PostCSS
- **Animations**: Framer Motion
- **ML Runtime**: ONNX Runtime Web (`onnxruntime-web`)
- **Icons & Charts**: Lucide React, Recharts
- **Training**: Python (`scikit-learn`, `pandas`, `skl2onnx`)

---

## Prerequisites

- **Node.js** v18+ (recommended)
- **npm** or **yarn**
- **Python 3.8+** (only if retraining the model)

---

## Quick Start

### Installation & Development

```bash
# Install dependencies
npm install

# Start dev server (usually http://localhost:5173)
npm run dev
```

### Production Build

```bash
# Build optimized bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Model Training (Optional)

To retrain the model with your own dataset:

```bash
cd ml
pip install pandas scikit-learn skl2onnx onnx
python train.py
# Move generated model.onnx to public/ folder
```

The `ml/` folder contains `train.py` (training script) and `dataset.csv` (sample data).

---

## Project Structure

```
dengue-detection-app/
├── ml/                    # Training scripts and data
│   ├── train.py
│   └── dataset.csv
├── public/                # Static assets
│   ├── model.onnx         # Pre-trained ML model
│   └── ...
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── Layout.jsx
│   │   ├── ParticleBackground.jsx
│   │   └── TiltCard.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   ├── Predict.jsx
│   │   ├── Dashboard.jsx
│   │   └── About.jsx
│   ├── utils/             # Helper functions
│   │   └── model.js       # ONNX inference logic
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── tailwind.config.cjs
└── vite.config.js
```

---

## Medical Disclaimer

**For educational purposes only.** This application is not a certified medical device and should not be used as a substitute for professional medical diagnosis. Always consult a healthcare provider for medical concerns.

---

## License

See LICENSE file for details (or add one to the repository).

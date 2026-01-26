# JORA Luxury E-commerce - Frontend

This is the frontend for **JORA**, a premium luxury clothing brand platform. It is built using **Next.js 14+**, **TypeScript**, and **Tailwind CSS**, designed to provide a high-end, cinematic shopping experience.

---

## 📜 Origin & Requirements

This project was developed based on the **"JORA E-commerce Website Requirements"** documentation. 

The core mission was to create a digital presence that reflects "Timeless Elegance" and "Uncompromising Quality." key features implemented from the requirements include:
- **Luxury Aesthetic**: Minimalist design with high-fashion imagery.
- **B2C & B2B Dual Nature**: Standard retail shopping plus a dedicated Wholesale/B2B portal.
- **Modular Collections**: Easy navigation through the "Gentleman," "Ethereal," and "Heritage" lines.

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/edusphere-coder/jora-ecommerce-frontend
cd jora-ecommerce-frontend
```

### 2. Local Development
Ensure you have **Node.js 20+** installed.

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🐳 Running with Docker

This frontend is containerized for easy deployment and consistent environments.

### Using Docker Compose (Recommended)
If you are at the project root:
```bash
docker-compose up frontend
```

### Using Docker Standalone
```bash
# Build the image
docker build -t jora-frontend .

# Run the container
docker run -p 3000:3000 jora-frontend
```

---

## 🏗️ Project Structure

- **`/app`**: Next.js App Router pages (Home, Shop, Collections, Lookbook, etc.).
- **`/components`**: Reusable UI components (Buttons, Inputs, Luxury Cards).
- **`/lib`**: API client logic and TypeScript type definitions.
- **`/public`**: High-resolution luxury assets (AI-generated branding).
- **`tailwind.config.ts`**: Custom design tokens for the JORA brand identity.

---

## 🎨 Mock Data for Showcase
To facilitate immediate showcasing and sharing, the **Shop** and **Product Detail** pages currently use high-quality **Mock Data**. This allows the site to function perfectly for demos without requiring a live backend or database connection.

---

## 🛠️ Tech Stack
- **Framework**: Next.js 14+
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons/UI**: Custom SVG & Lucide-style iconography
- **Deployment**: Docker / Kubernetes Ready

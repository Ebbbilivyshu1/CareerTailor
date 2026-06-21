# CareerTailor AI

**An AI-powered Career Optimization Platform** designed specifically for freshers, students, and recent graduates. 

CareerTailor AI allows users to create a "Master Career Profile" once and automatically generate multiple ATS-optimized, role-specific resumes and cover letters tailored to their target jobs.

Built as a lightweight, fast, and privacy-focused web application. No backend, no paid APIs, and 100% data privacy since all your data is stored securely in your browser's local storage.

## ✨ Features

- **Master Profile:** Enter your details (education, skills, internships, projects, achievements) once.
- **Role-Specific Optimization:** Automatically filter and rank your profile data based on relevance to a specific job role (e.g., Frontend Developer vs. Data Analyst).
- **Multiple ATS Templates:**
  - Modern Professional
  - ATS Minimalist
  - Corporate Executive
- **Cover Letter Generator:** Automatically drafts a professional cover letter based on your master profile, the selected role, and provided job description.
- **Privacy First (Local Storage):** All user data is saved directly in your browser. No databases, no tracking.
- **Instant PDF Export:** High-quality, native browser-rendered PDF exports of your resumes and cover letters without relying on slow or paid server-side generators.

## 🛠 Tech Stack

- **Framework:** React + Vite
- **Styling:** Vanilla CSS (Custom Design System, Modern UI, Glassmorphism)
- **Icons:** Lucide React
- **Data Persistence:** Browser LocalStorage
- **Deployment Target:** Vercel (Static Site)

## 🚀 Getting Started Locally

To run this project on your local machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/careertailor-ai.git
   cd careertailor-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🌐 Deployment (Vercel)

This project is fully optimized for free hosting on Vercel as a static site. No backend configuration or environment variables are required.

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel will automatically detect **Vite** settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. Your app will be live in seconds!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/careertailor-ai/issues).

## 📝 License

This project is licensed under the MIT License.

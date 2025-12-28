# Engagelytics – AI-Powered Social Media Analytics Platform

Social media creators and businesses rely heavily on engagement metrics to drive visibility and growth, yet performance data remains fragmented, difficult to interpret, and largely underutilized for strategic decision-making. Most existing tools focus on displaying isolated metrics such as likes, comments, and reach, without explaining underlying performance patterns or guiding future content strategy.

**Engagelytics** is an AI-powered social media analytics and content strategy optimization platform that transforms raw engagement data into actionable intelligence. By analyzing post performance across content formats and detecting patterns using agentic AI, Engagelytics enables users to ask natural-language questions, understand what drives engagement, and receive data-driven recommendations on what to post, when to post, and how to optimize content—turning social media analytics into clear, strategic actions rather than assumptions.

> ⚠️ **Note:** This project is actively under development. Many features are still being built!

---

## 🚀 Live Demo

🔗 **Coming Soon**  
*Currently in development – MVP version will be available shortly.*

---

## 🧠 Key Features

- 🔐 Secure authentication system with Firebase Auth
- 🔗 Connect multiple social accounts (Instagram, Facebook, YouTube)
- 📊 Real-time dashboard with engagement visualizations
- 🤖 AI-powered analytics with natural language queries
- 📈 Content performance pattern detection
- 💡 Data-driven recommendations for content optimization
- 🌙 Responsive interface with dark mode support

---

## 🛠️ Tech Stack

| Technology        | Primary Use                                  |
|------------------|----------------------------------------------|
| **Next.js 14**   | React framework with App Router              |
| **Firebase**     | Authentication & Hosting                     |
| **Tailwind CSS** | Fast and responsive styling                  |
| **TypeScript**   | Static typing for reliability                |
| **Google Genkit**| AI-powered analytics engine                  |
| **Meta API**     | Data from Instagram & Facebook               |
| **YouTube API**  | YouTube channel analytics                    |
| **OAuth 2.0**    | Secure social media connections              |

---

## 🧪 Local Installation

1. Clone the repository:

```bash
git clone https://github.com/manishraje28/Engagelytics.git
cd Engagelytics
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
# Edit .env.local with your Firebase credentials
```

4. Run the development server:

```bash
npm run dev
```

---

## 📁 Project Structure

```
src/
├── app/              # Routes and pages (Next.js App Router)
├── components/       # Reusable UI components
├── lib/              # Utility functions, configurations
├── hooks/            # Custom React hooks
├── ai/               # AI flows and Genkit configuration
```

---

## 📌 Roadmap

- [x] Base setup with Next.js and Firebase
- [x] Login system and route protection
- [x] Initial dashboard with UI components
- [x] AI Style Guide analyzer
- [x] AI Analyst chat interface
- [ ] Real integration with Meta API (Instagram/Facebook)
- [ ] YouTube Analytics integration
- [ ] Content performance pattern detection
- [ ] Automated posting recommendations
- [ ] Multi-account support per user
- [ ] Deployment to production

---

## 🌐 Deployment

The project will be deployed on:

- **Firebase App Hosting** – Full-stack hosting solution
- **Vercel** – Alternative frontend hosting

---

## 🤝 Contributing

Contributions are welcome! If you have ideas, improvements, or find bugs:

1. Fork the repository
2. Create a branch:
   ```bash
   git checkout -b feature/new-feature
   ```
3. Make your changes and commit:
   ```bash
   git commit -m "Add new feature"
   ```
4. Push your branch:
   ```bash
   git push origin feature/new-feature
   ```
5. Open a Pull Request 🚀

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

**Manish Raje**  
GitHub: [@manishraje28](https://github.com/manishraje28)

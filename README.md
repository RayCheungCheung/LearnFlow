# LearnFlow Pro - AI Study Planner & Flashcards

## 📚 Project Overview

LearnFlow Pro is an AI-driven learning platform that combines Notion-style organizational management with Quizlet learning tools. This project provides a complete web application that helps students and learners effectively manage learning materials, create flashcards, plan learning progress, and track learning outcomes.

---

## ✨ Main Features

### 📊 Dashboard

- Personalized welcome message and learning statistics

- Overview of today's learning plan

- Learning progress tracking (active subjects, completion rate, consecutive learning days)

### 📅 Study Plan

- AI-generated personalized study plan

- Task management (add, edit, delete, mark as completed)

- Time tags and subject categorization

- Real-time task status indicators (in progress, completed)

### 🃏 Flashcard System

- Interactive flip-card learning

- Card progress tracking (current cards/total number of cards)

- Self-assessment system (Poor / Fair / Good / Excellent)

- Card navigation (previous card / next card)

- Progress bar display

### 📁 Material Management

- Multi-format file upload (images, PDFs, documents, text files)

- Drag and drop upload support

- Recently Uploaded Materials List

- Materials Categories and Tags

### 👤 User Account

- Registration/Login System

- Free vs. Premium Plan Differentiation

- Usage Tracking (Flashcard Count, AI Plan Usage, Storage Space)

- Personal Profile Settings

### 💳 Payment System

- Monthly ($9.99) and Annual ($99.99) Plans

- Credit Card Payment Form

- Transaction History

- Payment Method Management

- Invoice Export Function (CSV)

### 🤖 AI Functions

- AI Learning Plan Generation

- AI Teaching Assistant Consultation

- Automated Material Analysis and Processing

### 🔔 Notification System

- Instant Notification Reminders

- Unread Notification Count

- Notification Center Panel

### 🎨 Theme Switching

- One-Click Dark/Light Mode Switching

- Responsive Design, Adaptable to Various Devices

---

## 🛠️ Technology Stack

### Frontend

- **HTML5** - Structural Markup

- **CSS3** - Style Design (Custom Variables, Flexbox, Grid, Animations)

- **JavaScript (ES6+)** - Interactive Features and State Management

- **Font Awesome 6** - Icon Library

- **Toastr** - Notification Library

### Storage

- **LocalStorage** - Persistent Storage of User Data

---

## 📁 Project Structure

```
learnflow-pro/

│
├── index.html # Main Page HTML

├── style.css # All Style Definitions

├── script.js # All JavaScript Functions

│
└── README.md # Project Description File

```

---

## 🚀 Quick Start

### Method 1: Direct Execution

1. Download all three files to the same folder

2. Open `index.html` in your browser to use it.

### Method Two: Using a Local Server (Recommended)

```bash

# Start a simple server using Python

python -m http.server 8000

# Or use Node.js's live-server

npx live-server

```

---

## 🎯 Use Cases

### Student Learning

- Upload class notes and handouts

- Create subject-specific flashcards

- AI automatically generates review plans

- Track learning progress

### Language Learning

- Create vocabulary flashcards

- Self-assess memory level

- Systematic review plan

### Professional Exam Preparation

- Large question bank management

- Progress tracking and analysis

- AI optimizes review schedule

---

## 💡 Features and Highlights

1. **AI Integration** - More than just a simple flashcard tool, it intelligently generates learning plans.

2. **Complete Payment Process** - Showcases the complete user journey from free to paid

3. **Responsive Design** - Works perfectly on phones, tablets, and computers

4. **Instant Feedback** - Toast notifications and animations enhance the user experience

5. **Data Persistence** - Saves user progress using LocalStorage

6. **Keyboard Shortcuts** - Improves operational efficiency for advanced users

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Function |

|--------|------|

| `F` | Flip flashcard |

| `←` | Previous flashcard |

| `→` | Next flashcard |

| `Ctrl + N` | Open Notification Center |

| `Ctrl + U` | Open Upload Window |

| `Esc` | Close All Pop-ups |

---

## 🔮 Future Expansion Directions

- [ ] Backend API Integration

- [ ] Database Storage (Replacing LocalStorage)

- [ ] Real AI Model Integration

- [ ] Community sharing features

- [ ] Collaborative learning

- [ ] Mobile applications (React Native / Flutter)

- [ ] Advanced learning analytics charts

- [ ] Third-party login (Google, GitHub)

---

## 📝 Authorization and Disclaimer

This project is an educational demonstration project showcasing modern web application development patterns and best practices. All illustrations and design elements are for learning purposes only.

---

**Made with ❤️ for learners everywhere**

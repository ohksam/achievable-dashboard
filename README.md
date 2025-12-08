# Achievable SAT Dashboard

This project is a single-page dashboard that represents what a high-school learner might see when logging into Achievable midway through their SAT preparation. It is intentionally a UX facade rather than a full product, per the prompt. The goal was to demonstrate product thinking, clean UI structure, and modern Next.js + TypeScript practices.

---

## 🎯 Product Goals

- Give the learner an immediate sense of progress and confidence  
- Highlight strengths and weaknesses across SAT skill domains  
- Provide a clear, actionable next step for studying  
- Keep the interface calm, approachable, and low-stress  
- Mirror the design patterns used by modern edtech platforms (Achievable, Khan Academy, Coursera)

---

## 🧠 Key Features

### **Smart Default: Auto-select weakest skill**
On load, the dashboard automatically selects the learner’s *weakest skill* based on mastery percentages.  
This immediately focuses attention on the area where study effort is most impactful.

### **Structured SAT skill navigation**
The left sidebar breaks skills into the SAT’s two domains:

- **Reading & Writing**  
- **Math**

Hovering or clicking updates the content panel instantly.

### **Dynamic skill detail panel**
The main card includes:

- Skill overview  
- Mastery percentage  
- Questions answered  
- Progress bar  
- A recommended “next focused session”  
- Quick actions (e.g., 20-minute practice, review past mistakes)

### **Recent activity feed**
A simple, readable activity section to reinforce momentum and consistency.

### **Clean, modern UI**
- Rounded-xl card components  
- Subtle shadows for hierarchy  
- Soft color palette for cognitive ease  
- Smooth animated profile dropdown  
- Responsive layout for mid-size screens

---

## 🛠️ Tech Stack

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**

These choices support rapid iteration, clear component boundaries, and a modern feel similar to Achievable’s production stack.

---

## 📁 Component Structure

```
app/
  ├── components/
  │     ├── Header.tsx
  │     ├── SkillSidebar.tsx
  │     ├── SkillDetail.tsx
  │     ├── RecentActivity.tsx
  │     ├── UserMenu.tsx
  │     └── ComingSoon.tsx
  ├── data/
  │     └── mastery.ts
  ├── types/
  │     └── Skill.ts
  └── page.tsx
```

Each component is intentionally small and focused.  
Shared data (such as mastery percentages) is extracted into a dedicated module.


---

## 🎨 Design Choices

- **Blue-first palette** for trust, clarity, and reduced decision fatigue  
- **Rounded-xl containers** to create a friendlier, student-oriented feel  
- **Shadow-sm** for card hierarchy without visual noise  
- **Minimal accents** to keep attention on content rather than decoration  
- **Clear text hierarchy** (section titles, micro-copy, buttons)

The overall goal was to make a stressed test-prep student feel oriented and encouraged within seconds.

---

## 🚀 If I Had More Time

- Dark mode toggle  
- Mobile-first layout  
- Animated transitions for skill panels  
- Actual study streaks or goal tracking  
- Embedded lesson previews or video support  
- API-driven mastery + activity instead of static data  
- Teacher/coach view for monitoring student progress

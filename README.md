# 🧠 Quiz Application

A web-based quiz application built with **Next.js** and **TypeScript**, designed to demonstrate timed quizzes, client-side authentication, and clean state management using React Context.

---

## ✨ Features

- ✅ Client-side authentication (username-based)
- ✅ Quiz session management
- ✅ Countdown timer
- ✅ Automatic question navigation (no "Next" button)
- ✅ Result summary with performance evaluation
- ✅ Restart quiz & return to home
- ✅ Responsive & modern UI
- ✅ Component-based architecture

---

## 🔐 Authentication

- Authentication is handled on the client side
- User data is stored in `localStorage`
- Auth state is shared using React Context

---

## ⏱️ Quiz Flow

1. User starts the quiz
2. Questions are fetched and shuffled
3. Timer starts automatically
4. User selects an answer
5. App proceeds to the next question automatically
6. Quiz ends when:
   - All questions are answered, or
   - Time runs out
7. User is redirected to the result page

---

## 📊 Result Page

The result page displays:

- Final score percentage
- Performance level:
  - Excellent
  - Good
  - Fair
  - Needs Improvement
- Number of:
  - Correct answers
  - Incorrect answers
  - Skipped questions
- Action buttons:
  - Restart Quiz
  - Return to Home

---


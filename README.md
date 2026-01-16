---
# 📝 Todo Application

A simple yet powerful **Todo Application** built using **HTML, CSS, JavaScript, and Bootstrap**.
This app allows users to **add, complete, delete, filter, and persist tasks** using browser **Local Storage**.
---

## 🚀 Live Features

- ➕ Add new tasks
- ✅ Mark tasks as completed
- ❌ Delete tasks
- 🔍 Filter tasks (Active / Completed / All)
- 💾 Persistent storage using `localStorage`
- 📊 Real-time task counters
- 🎨 Clean & responsive UI with Bootstrap

---

## 🎥 Demo Video

Watch the complete working demo of the Todo Application here:

[![Todo App Demo](https://img.youtube.com/vi/VIDEO_ID/0.jpg)](https://drive.google.com/file/d/1_WDK45HTF4ja9LWIC5gvGPDKKNksfFL5/view?usp=drive_link)

---

## 📸 Preview

> **UI Highlights**

- Minimal and clean design
- Responsive layout
- Visual differentiation for completed tasks

---

## 🛠️ Tech Stack

| Technology            | Purpose                      |
| --------------------- | ---------------------------- |
| **HTML5**             | Structure of the application |
| **CSS3**              | Styling & layout             |
| **JavaScript (ES6)**  | Application logic            |
| **Bootstrap 4**       | Responsive UI                |
| **Font Awesome**      | Icons                        |
| **Local Storage API** | Data persistence             |

---

## 📂 Project Structure

```
todo-application/
│
├── index.html      # Main HTML file
├── styles.css      # Styling
├── script.js       # JavaScript logic
└── README.md       # Project documentation
```

---

## ⚙️ How It Works

### 1. Adding a Task

- User enters a task in the input field.
- Clicking **Add** pushes the task into the todo list.
- Tasks are assigned a unique ID.

### 2. Completing a Task

- Checkbox toggles task completion.
- Completed tasks get a strikethrough style.
- State is saved in local storage.

### 3. Deleting a Task

- Click the trash icon to remove a task.
- Updates UI and local storage instantly.

### 4. Filters

- **Active** → Shows pending tasks
- **Completed** → Shows completed tasks
- **All** → Shows all tasks
- Filter state is preserved across refreshes.

### 5. Data Persistence

- Tasks and selected filters are stored using `localStorage`.
- Reloading the page restores the previous state.

---

## 📊 Task Counters

- **Active Count** → Pending tasks
- **Completed Count** → Finished tasks
- **All Count** → Total tasks

Counters update automatically on every action.

---

## 💾 Local Storage Keys Used

| Key          | Description          |
| ------------ | -------------------- |
| `todoList`   | Stores all tasks     |
| `todoFilter` | Stores active filter |

---

## 🧠 Core Concepts Used

- DOM Manipulation
- Event Handling
- Array Filtering
- Object State Management
- Browser Local Storage
- Responsive Design

---

## 🖥️ Installation & Usage

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/todo-application.git
   ```

2. Navigate to the project folder:

   ```bash
   cd todo-application
   ```

3. Open `index.html` in your browser.

✔️ No additional setup required.

---

## 📈 Future Enhancements

- ✏️ Edit todo items
- 🗓️ Due dates
- 🌙 Dark mode
- 🔐 User authentication
- ☁️ Cloud database integration

---

## 👨‍💻 Author

**Pavan Kumar**
B.Tech CSE (Data Science)
Frontend & JavaScript Enthusiast

---

## 📜 License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute it.

---

## ⭐ Acknowledgements

- Bootstrap Documentation
- Font Awesome
- Google Fonts

---

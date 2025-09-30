# Live Polling System 📊

[cite_start]A real-time polling application built for the Intervue.io SDE Intern Assignment[cite: 2]. This full-stack project features two distinct user roles, Teacher and Student, allowing for dynamic, live-updating polls with an integrated chat system. [cite_start]The UI is designed to be clean and intuitive, following the provided Figma layout[cite: 39].

**Live Demo Link:** [Your Deployed Vercel URL Here]

---

## ## Features

### **Teacher Features**
* [cite_start]**Create Polls:** Dynamically create polls with a custom question and multiple options[cite: 21].
* [cite_start]**Configurable Timer:** Set a custom time limit for each poll to control the voting duration[cite: 41].
* [cite_start]**Live Results:** View poll results update in real-time as students cast their votes[cite: 22].
* [cite_start]**Student Management:** View a list of all connected students and remove them from the session if needed[cite: 42].
* [cite_start]**View Past Polls:** Access a history of previously conducted polls and their final results[cite: 44].

### **Student Features**
* [cite_start]**Join Session:** Enter a name to join the polling session[cite: 27].
* [cite_start]**Vote:** Submit an answer to a poll within the given time limit[cite: 28, 30].
* [cite_start]**View Results:** See the live results of the poll immediately after casting a vote[cite: 29].

### **General Features**
* [cite_start]**Real-time Chat:** A persistent chat window allows all participants (teachers and students) to communicate throughout the session[cite: 44].

---

## ## Screenshots


_Teacher's Dashboard - Creating a new poll._


_Student's View - Voting on an active poll._


_Live Results - Displayed for both Teacher and Students._

---

## ## Technology Stack

* [cite_start]**Frontend:** React (with Hooks for state management)[cite: 32], Socket.io-Client
* [cite_start]**Backend:** Node.js, Express.js, Socket.io [cite: 33]
* **Deployment:**
    * Frontend hosted on **Vercel**.
    * Backend hosted on **Render**.

---

## ## Installation and Local Setup

To get this project running on your local machine, follow these steps.

### **Prerequisites**
* Node.js (v18 or later)
* npm (comes with Node.js)
* Git

### **1. Clone the Repositories**
You will need to clone both the client and server repositories into a parent folder on your machine.
```bash
# Clone the server repository
git clone [Your Server GitHub Repo URL]

# Clone the client repository
git clone [Your Client GitHub Repo URL]



## 2. Backend Setup
In a new terminal window, navigate to the server folder and run the following commands:

Bash

# Go into the server directory
cd your-server-repo-name

# Install the necessary dependencies
npm install

# Start the backend development server (runs on http://localhost:4000)
npm start
## 3. Frontend Setup
Open a second, separate terminal window. Navigate to the client folder and run:

Bash

# Go into the client directory
cd your-client-repo-name

# Install the necessary dependencies
npm install

# Start the React development server (opens http://localhost:3000 in your browser)
npm start
## 4. You're All Set!
Open http://localhost:3000 in your web browser. You can open multiple tabs or windows to simulate a teacher and multiple students.

💬 Real-Time Chat Application

This project is a basic real-time chat system developed using Node.js, Socket.IO, HTML, and CSS. It allows multiple users to communicate instantly through a web interface.

🌟 Key Features

Users can join the chat by providing a username.

Messages are delivered instantly using real-time communication.

Alerts are shown when a user enters or leaves the chat room.

Chat messages align left or right depending on the sender.

Clean and modern GitHub dark-theme inspired UI.

Logout option to exit the chat session.

No database integration initially (messages are session-based).

🛠️ Tech Stack

Node.js – Backend runtime

Express.js – For serving frontend files

Socket.IO – Enables real-time WebSocket communication

HTML5 & CSS3 – User interface design

Vanilla JavaScript – Client-side functionality

🚀 Getting Started

Clone the project repository:

git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name


Install the required packages:

npm install


Start the server:

node server.js


Access the application in your browser:

http://localhost:3000

📁 Folder Structure
/public
  ├── index.html        # User login screen
  ├── chat.html         # Main chat interface
  ├── styles.css        # Dark theme styling
  └── script.js         # Client-side JavaScript

server.js               # Node.js server configuration

📌 Additional Information

Chat messages are stored temporarily in server memory.

A database such as MongoDB can be integrated later for message persistence.
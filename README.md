Culinary Canvas 🍳

Culinary Canvas is a full-stack MERN application designed for food lovers to share professional recipes and engaging culinary stories. The platform features a responsive grid layout, interactive commenting systems, and expandable content views.

✨ Features

Responsive Recipe Grid: A dynamic layout that displays recipes beautifully across all devices.

Interactive Recipes: Expandable cards showing ingredients, cooking steps, and calorie counts.

Culinary Blogs: Long-form food stories with "Read More" functionality.

Community Engagement: Real-time commenting system with name, email, and feedback tracking.

Instant Notifications: Professional toast notifications for user actions (posting recipes/comments).


🚀 Tech Stack

Frontend: React.js, React Router, Axios, React-Toastify

Backend: Node.js, Express.js

Database: MongoDB (Mongoose)

Styling: CSS3 (Flexbox & Grid)



🛠️ Installation & Setup

*Clone the repository git clone https://github.com/YOUR_USERNAME/culinary-canvas.git cd culinary-canvas

*Backend Setup cd server npm install Create a .env file in the server directory: MONGO_URI=your_mongodb_connection_string PORT=5000 Start the server: npm start

*Frontend Setup cd ../client npm install npm run dev



📂 Project Structure culinary-canvas/ ├── client/ # React frontend │ ├── src/ │ │ ├── components/ │ │ └── api.js ├── server/ # Node.js backend │ ├── models/ │ ├── routes/ │ └── server.js └── README.md
import "./App.css"
import {Car, Pyramid} from "lucide-react"
import Card from "./components/card.jsx"
function App() {
  const profiles = [
  {
    id: 1,
    profilePhoto: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Ekamjot Singh",
    skills: "React, Node.js, Express, MongoDB",
    pricePerHour: 10,
  },
  {
    id: 2,
    profilePhoto: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Aarushi Mehta",
    skills: "UI/UX Design, Figma, Adobe XD",
    pricePerHour: 15,
  },
  {
    id: 3,
    profilePhoto: "https://randomuser.me/api/portraits/men/76.jpg",
    name: "Rohan Patel",
    skills: "Python, Data Analysis, Machine Learning",
    pricePerHour: 20,
  },
  {
    id: 4,
    profilePhoto: "https://randomuser.me/api/portraits/women/12.jpg",
    name: "Simran Kaur",
    skills: "Frontend Development, JavaScript, React, CSS",
    pricePerHour: 12,
  },
  {
    id: 5,
    profilePhoto: "https://randomuser.me/api/portraits/men/51.jpg",
    name: "Arjun Verma",
    skills: "Cloud Computing, AWS, Docker, Kubernetes",
    pricePerHour: 25,
  },
];
  return (
    <div className="parent">
  {profiles.map((user) => (
    <Card key={user.id} profile={user.profilePhoto} name = {user.name} skill = {user.skills} price = {user.pricePerHour} />
  ))}
</div>
  )
}

export default App

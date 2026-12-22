
import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

function App() {
  // Students data sample
  const [students, setStudents] = useState([
    {
      name: "Sara Ahmed",
      image: "https://i.pravatar.cc/150?img=47",
      email: "hana.bekele@example.com",
      course: "React Development",
      studentId: "ST001",
    },
    {
      name: "Dawit Tadesse",
      image: "https://i.pravatar.cc/150?img=12",
      email: "dawit.tadesse@example.com",
      course: "UI/UX Design",
      studentId: "ST002",
    },
    {
      name: "Meron Abebe",
      image: "https://i.pravatar.cc/150?img=44",
      email: "meron.abebe@example.com",
      course: "JavaScript Development",
      studentId: "ST003",
    },
    {
      name: "Hana Alemu",
      image: "https://i.pravatar.cc/150?img=45",
      email: "hana.alemu@example.com",
      course: "Frontend Development",
      studentId: "ST004",
    },
    {
      name: "Nahom Tesfaye",
      image: "https://i.pravatar.cc/150?img=13",
      email: "nahom.tesfaye@example.com",
      course: "Data Science",
      studentId: "ST005",
    },
    {
      name: "Dawit Girma",
      image: "https://i.pravatar.cc/150?img=11",
      email: "dawit.girma@example.com",
      course: "Backend Development",
      studentId: "ST006",
    },
    {
      name: "Selamawit Alemu",
      image: "https://i.pravatar.cc/150?img=49",
      email: "selamawit.alemu@example.com",
      course: "Web Development",
      studentId: "ST007",
    },
    {
      name: "Meron Kebede",
      image: "https://i.pravatar.cc/150?img=48",
      email: "meron.kebede@example.com",
      course: "Python Programming",
      studentId: "ST008",
    },
  ]);

  // Search input state
  const [searchTerm, setSearchTerm] = useState("");

  // Filter students by name or course
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <StudentList students={filteredStudents} />

      <footer>
        <p>© 2026 Evergreen Student Directory</p>
        <p>Built with React</p>
      </footer>
    </div>
  );
}

export default App;

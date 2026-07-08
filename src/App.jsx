import Navbar from "./components/Navbar.jsx";
import SearchBar from "./components/SearchBar.jsx"
import CourseCard from "./components/CourseCard.jsx"
import { useState, useEffect } from "react";

// const courses=[
//   {
//     id:1,
//     courseName:"React Basics",
//       courseInstructor:"Hitesh",
//       duration:"8 weeks",
//       level:"Beginner"
//   },
//   {
//     id:2,
//     courseName:"Node",
//       courseInstructor:"Piyush",
//       duration:"4 weeks",
//       level:"Advanced"
//   },
//   {
//     id:3,
//     courseName: "C++",
//       courseInstructor: "Love Babbar",
//       duration: "12 weeks",
//       level: "Beginner"
//   },
//   {
//     id:4,
//     courseName: "Java",
//       courseInstructor: "Angela Yu",
//       duration: "8 weeks",
//       level: "Intermediate"
//   }
// ]

function App() {
  const [search, setSearch]= useState("");
  const [courses, setCourse]=useState([]);
  useEffect(()=>{
    async function fetchCourse(){
      const res= await fetch("https://jsonplaceholder.typicode.com/users");
      const data= await res.json();
      setCourse(data);
    }
    fetchCourse();
  }, [])
  return (
    <>
      <Navbar title="Admin Dashboard"/>
      <SearchBar 
      search={search}
      setSearch={setSearch}
      />
      {
        courses.
        filter((course)=>{
          return (
            course.courseName.toLowerCase().includes(search.toLowerCase())
          )
        })
        .map((course)=>{
          return (
            <CourseCard
            key={course.id}
            courseName={course.courseName}
            courseInstructor={course.courseInstructor}
            duration={course.duration}
            level={course.level}
            />
          )
        })
      }
    </>
  )
}

export default App

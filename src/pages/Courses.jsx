import { useState } from "react";

function Courses() {
  const allCourses = [
    { id: 1, name: "React JS", category: "Frontend", level: "Beginner", students: 1200 },
    { id: 2, name: "Java Programming", category: "Backend", level: "Beginner", students: 950 },
    { id: 3, name: "Node JS", category: "Backend", level: "Intermediate", students: 800 },
    { id: 4, name: "MongoDB", category: "Database", level: "Intermediate", students: 650 },
    { id: 5, name: "MERN Stack", category: "Full Stack", level: "Advanced", students: 900 },
    { id: 6, name: "Spring Boot", category: "Backend", level: "Advanced", students: 700 },
    { id: 7, name: "Vue JS", category: "Frontend", level: "Intermediate", students: 550 },
    { id: 8, name: "Python", category: "Backend", level: "Beginner", students: 1100 },
    { id: 9, name: "AWS Cloud", category: "Cloud", level: "Advanced", students: 480 },
    { id: 10, name: "Docker & Kubernetes", category: "DevOps", level: "Advanced", students: 620 },
  ];

  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const filteredCourses = filter === "All" 
    ? allCourses 
    : allCourses.filter(course => course.category === filter);

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "students") return b.students - a.students;
    if (sortBy === "level") {
      const levels = { "Beginner": 1, "Intermediate": 2, "Advanced": 3 };
      return levels[a.level] - levels[b.level];
    }
    return 0;
  });

  const categories = ["All", ...new Set(allCourses.map(c => c.category))];

  return (
    <div className="page-container">
      <h1>📚 Our Courses</h1>
      
      <div className="filters">
        <div className="filter-group">
          <label>Category: </label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by: </label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="students">Popular (Students)</option>
            <option value="level">Level</option>
          </select>
        </div>
      </div>

      <div className="courses-grid">
        {sortedCourses.map((course) => (
          <div key={course.id} className="course-card">
            <h3>📘 {course.name}</h3>
            <p><strong>Category:</strong> {course.category}</p>
            <p><strong>Level:</strong> <span className={`level ${course.level.toLowerCase()}`}>{course.level}</span></p>
            <p><strong>Students:</strong> {course.students}</p>
            <button className="course-btn">Enroll Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;

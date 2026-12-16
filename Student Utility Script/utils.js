
const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" },
];

const calculateGrade = (score) => {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "F";
  }
};

console.log("Grade for score 85:", calculateGrade(85));
console.log("Grade for score 58:", calculateGrade(58));

const filterStudents = (students, minScore) => {
  return students.filter((student) => student.score >= minScore);
};

console.log("Filtered students:", filterStudents(students, 80));

const averageScore = (students) => {
  if (students.length === 0) {
    return 0;
  }

  const total = students.reduce((sum, student) => {
    return sum + student.score;
  }, 0);

  return Number((total / students.length).toFixed(2));
};

console.log("Average score:", averageScore(students));
console.log("Empty array average:", averageScore([]));

const searchByName = (students, query) => {
  return students.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase())
  );
};

console.log("Search results:", searchByName(students, "ha"));

const getSummary = (students) => {
  if (students.length === 0) {
    return {
      total: 0,
      average: 0,
      highest: 0,
      lowest: 0,
    };
  }

  const scores = students.map((student) => student.score);

  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores),
  };
};

console.log("Student summary:", getSummary(students));

const passRate = (students) => {
  if (students.length === 0) {
    return 0;
  }

  const passed = students.filter((student) => student.score >= 70);

  return Number(((passed.length / students.length) * 100).toFixed(2));
};

console.log("Pass rate:", passRate(students) + "%");

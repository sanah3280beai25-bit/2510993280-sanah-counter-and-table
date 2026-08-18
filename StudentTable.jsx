function StudentTable() {const students = [
    {
id: 1,
name: "Rahul",
course: "CSE",
marks: 75,
attendance: 80
    },
    {
id: 2,
name: "Priya",
course: "AI",
marks: 65,
attendance: 55
    },
    {
id: 3,
name: "Aman",
course: "CSE",
marks: 40,
attendance: 90
    },
    {
    id: 4,
    name: "Simran",
    course: "AI",
    marks: 85,
    attendance: 70
    }
];

return (
    <table border="1">
    <thead>
        <tr>
        <th>Name</th>
        <th>Course</th>
        <th>Marks</th>
        <th>Attendance</th>
        <th>Final Status</th>
        </tr>
    </thead>

    <tbody>
        {students.map((student) => {
        let status;

        if (student.marks < 50) {
            status = "Fail";
        } else if (
            student.marks > 50 &&
            student.attendance > 60
        ) {
            status = "Pass";
        } else {
        status = "Attendance Shortage";
        }

        return (
            <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.course}</td>
            <td>{student.marks}</td>
            <td>{student.attendance}%</td>
            <td>{status}</td>
            </tr>
        );
        })}
    </tbody>
    </table>
);
}

export default StudentTable;
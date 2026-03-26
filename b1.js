let students = [  
    { id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
    { id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
    { id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
    { id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
    { id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];

let idUpdate;

// Lưu mảng lên local
const saveData = () => {
    localStorage.setItem("listStudent", JSON.stringify(students));
};

// Lấy dữ liệu từ local về js
const getData = () => {
    let data = localStorage.getItem("listStudent");
    if (data) {
        students = JSON.parse(data);
    }
};

getData();

const handleRenderData = () => {
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";
    students.forEach((student, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.class}</td>
        <td>
            <button onClick={handleUpdate(${student.id})}>Sửa</button>
        </td>`;

        tbody.appendChild(tr);
    });
};

// const handleRenderDatV2 = () => {
//     let listTableElement = document.getElementById("list_todo");
//     students.forEach((student, index) => {
//         const rowStudent = document.createElement("ul");
//         rowStudent.innerHTML = `
//         <li>${index}. ${student.name} (${student.age} - Lớp: ${student.class})</li>`;

//         listTableElement.appendChild(rowStudent);
//     });
// };

// handleRenderDatV2();
handleRenderData();


let buttonAddStudent = document.getElementById("btn_add");

let studentNameElement = document.getElementById("student_name");
let studentAgeElement = document.getElementById("student_age");
let studentClassElement = document.getElementById("student_class");

// Gọi sự kiện
buttonAddStudent.addEventListener("click", () => {
    let newStudent = {
        id: Date.now(),
        name: studentNameElement.value,
        age: studentAgeElement.value,
        class: studentClassElement.value
    };
    students.push(newStudent);

    handleRenderData();
    saveData();
    studentNameElement.value = "";
    studentAgeElement.value = "";
    studentClassElement.value = "";
});

let buttonUpdate = document.getElementById("btn_update");
let buttonCancel = document.getElementById("btn_cancel");

const handleUpdate = (id) => {
    buttonUpdate.style.display = "inline-block";
    buttonCancel.style.display = "inline-block";
    buttonAddStudent.style.display = "none";

    let findStudent = students.find(student => student.id === id);

    studentNameElement.value = findStudent.name;
    studentAgeElement.value = findStudent.age;
    studentClassElement.value = findStudent.class;
    idUpdate = id;
};

const handleUpdateData = () => {
    let findIndexStudentWantUpdate = students.findIndex((student) => student.id === idUpdate);

    students[findIndexStudentWantUpdate].name = studentNameElement.value;
    students[findIndexStudentWantUpdate].age = studentAgeElement.value;
    students[findIndexStudentWantUpdate].class = studentClassElement.value;

    saveData();
    handleRenderData();
    studentNameElement.value = "";
    studentAgeElement.value = "";
    studentClassElement.value = "";

    buttonUpdate.style.display = "none";
    buttonCancel.style.display = "none";
    buttonAddStudent.style.display = "inline-block";
};

buttonUpdate.addEventListener("click", handleUpdate);
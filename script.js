document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let regno = document.getElementById("regno").value;
    let department = document.getElementById("department").value;

    alert(
        "Student Added Successfully!\n\n" +
        "Name: " + name +
        "\nRegister Number: " + regno +
        "\nDepartment: " + department
    );

    console.log(name, regno, department);

    document.getElementById("studentForm").reset();

});
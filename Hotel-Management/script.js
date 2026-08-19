function addGuest() {

    let name = document.getElementById("name").value;
    let room = document.getElementById("room").value;
    let phone = document.getElementById("phone").value;

    if (name === "" || room === "" || phone === "") {
        alert("Please fill all fields");
        return;
    }

    fetch("http://localhost:8080/api/guests", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            room: room,
            phone: phone
        })
    })
    .then(response => response.text())
    .then(data => {
        alert(data);

        document.getElementById("name").value = "";
        document.getElementById("room").value = "";
        document.getElementById("phone").value = "";

        loadGuests();
    });
}

function loadGuests() {

    fetch("http://localhost:8080/api/guests")
        .then(response => response.json())
        .then(data => {

            let list = document.getElementById("guestList");

            list.innerHTML = "";

            data.forEach(guest => {

                list.innerHTML += `
                    <tr>
                        <td>${guest.name}</td>
                        <td>${guest.room}</td>
                        <td>${guest.phone}</td>
                    </tr>
                `;
            });
        });
}

loadGuests();
// ========================================
// FAKE API DATA FETCHER - DOM VERSION
// ========================================

let loadBtn = document.getElementById("loadBtn");
let userList = document.getElementById("userList");
let status = document.getElementById("status");

loadBtn.addEventListener("click", loadUsers);


async function loadUsers() {

    status.innerText = "Loading users...";

    userList.innerHTML = "";

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        let users = await response.json();

        status.innerText = "Users loaded successfully!";

        users.forEach(function(user) {

            let userDiv = document.createElement("div");

            userDiv.className = "user";

            userDiv.innerHTML = `
                <h3>${user.name}</h3>
                <p>Email: ${user.email}</p>
                <p>Phone: ${user.phone}</p>
                <p>City: ${user.address.city}</p>
            `;

            userList.appendChild(userDiv);

        });

    } catch (error) {

        status.innerText = "Failed to load users.";

        console.error("Error:", error);

    }
}
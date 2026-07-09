// ---------- LOGIN ----------
// const loginForm = document.querySelector("form");

// if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {

//     loginForm.addEventListener("submit", async (e) => {

//         e.preventDefault();

//         const username = loginForm.querySelectorAll("input")[0].value;
//         const password = loginForm.querySelectorAll("input")[1].value;

//         const response = await fetch("http://localhost:5000/login", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 username,
//                 password
//             })
//         });

//         const result = await response.json();

//         if (result.success) {
//             alert("Login Successful");
//             window.location.href = "search.html";
//         } else {
//             alert(result.message);
//         }

//     });
// }

// ---------- SIGNUP ----------
// if (window.location.pathname.includes("signup.html")) {

//     const signupForm = document.querySelector(".signup-form");

//     signupForm.addEventListener("submit", async (e) => {

//         e.preventDefault();

//         const inputs = signupForm.querySelectorAll("input");

//         const donor = {

//             name: inputs[0].value,
//             username: inputs[1].value,
//             dob: inputs[2].value,
//             bloodGroup: inputs[3].value,
//             phone: inputs[4].value,
//             city: inputs[5].value,
//             password: inputs[6].value

//         };

//         const response = await fetch("http://localhost:5000/signup", {

//             method: "POST",

//             headers: {
//                 "Content-Type": "application/json"
//             },

//             body: JSON.stringify(donor)

//         });

//         const result = await response.json();

//         alert(result.message);

//         signupForm.reset();

//     });

// }

// // ---------- SEARCH ----------
// if (window.location.pathname.includes("search.html")) {

//     const searchForm = document.querySelector("form");

//     searchForm.addEventListener("submit", async (e) => {

//         e.preventDefault();

//         const blood = document.getElementById("blood").value;
//         const city = document.getElementById("city").value;

//         const response = await fetch(
//             `http://localhost:5000/search?bloodGroup=${blood}&city=${city}`
//         );

//         const donors = await response.json();

//         console.log(donors);

//         if (donors.length === 0) {
//             alert("No donor found.");
//             return;
//         }

//         let output = "Available Donors\n\n";

//         donors.forEach((donor) => {

//             output +=
//                 `Name: ${donor.name}\n` +
//                 `Blood Group: ${donor.blood_group}\n` +
//                 `Phone: ${donor.phone}\n` +
//                 `City: ${donor.city}\n\n`;

//         });

//         alert(output);

//     });

// }


// ===============================================
// DonorHub - script.js
// Handles Login, Signup and Search
// ===============================================

const BASE_URL = "http://localhost:5000";

// ===============================================
// LOGIN
// ===============================================
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        if (username === "" || password === "") {
            alert("Please enter username and password.");
            return;
        }

        try {

            const response = await fetch(`${BASE_URL}/login`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    username,
                    password
                })

            });

            const result = await response.json();

            if (result.success) {

                alert("Login Successful!");

                window.location.href = "search.html";

            } else {

                alert(result.message);

            }

        } catch (error) {

            console.log(error);
            alert("Server connection failed.");

        }

    });

}


// ===============================================
// SIGNUP
// ===============================================
const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const donor = {

            name: document.getElementById("name").value.trim(),

            username: document.getElementById("username").value.trim(),

            dob: document.getElementById("dob").value,

            bloodGroup: document.getElementById("bloodGroup").value,

            phone: document.getElementById("phone").value.trim(),

            city: document.getElementById("city").value.trim(),

            password: document.getElementById("password").value

        };

        if (
            donor.name === "" ||
            donor.username === "" ||
            donor.dob === "" ||
            donor.bloodGroup === "" ||
            donor.phone === "" ||
            donor.city === "" ||
            donor.password === ""
        ) {

            alert("Please fill all fields.");
            return;

        }

        try {

            const response = await fetch(`${BASE_URL}/signup`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(donor)

            });

            const result = await response.json();

            alert(result.message);

            if (result.success) {

                signupForm.reset();

                window.location.href = "index.html";

            }

        } catch (error) {

            console.log(error);
            alert("Server connection failed.");

        }

    });

}



// ===============================================
// SEARCH DONOR
// ===============================================
const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const bloodGroup = document.getElementById("blood").value;

        const city = document.getElementById("city").value.trim();

        if (bloodGroup === "" || city === "") {

            alert("Please select blood group and enter city.");

            return;

        }

        try {

            const response = await fetch(

                `${BASE_URL}/search?bloodGroup=${bloodGroup}&city=${city}`

            );

            const donors = await response.json();

            const resultDiv = document.getElementById("result");

            resultDiv.innerHTML = "";

            if (donors.length === 0) {

                resultDiv.innerHTML =

                    "<h3 style='color:red;'>No Donor Found</h3>";

                return;

            }

            let table = `

                <h2>Available Donors</h2>

                <table border="1" cellpadding="10" cellspacing="0">

                    <tr>

                        <th>Name</th>

                        <th>Blood Group</th>

                        <th>Phone</th>

                        <th>City</th>

                    </tr>

            `;

            donors.forEach(function (donor) {

                table += `

                    <tr>

                        <td>${donor.name}</td>

                        <td>${donor.blood_group}</td>

                        <td>${donor.phone}</td>

                        <td>${donor.city}</td>

                    </tr>

                `;

            });

            table += "</table>";

            resultDiv.innerHTML = table;

        } catch (error) {

            console.log(error);

            alert("Unable to fetch donor details.");

        }

    });

}
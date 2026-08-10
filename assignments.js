// ========================================
// DAY 8 - ASSIGNMENTS
// ASYNC JAVASCRIPT
// ========================================


// ========================================
// ASSIGNMENT 1
// Fetch posts and print first 5 titles
// ========================================

console.log("========================================");
console.log("ASSIGNMENT 1 - FIRST 5 POST TITLES");
console.log("========================================");

async function getPosts() {

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        let posts = await response.json();

        for (let i = 0; i < 5; i++) {
            console.log(`${i + 1}. ${posts[i].title}`);
        }

    } catch (error) {

        console.error("Error:", error);

    }
}

getPosts();


// ========================================
// ASSIGNMENT 2
// Simulate downloading 3 files
// ========================================

console.log("========================================");
console.log("ASSIGNMENT 2 - FILE DOWNLOAD");
console.log("========================================");

function simulateDownload(file) {

    return new Promise(function(resolve) {

        let time = Math.floor(Math.random() * 5) + 1;

        console.log(
            `${file} download started...`
        );

        setTimeout(function() {

            console.log(
                `${file} download completed!`
            );

            resolve();

        }, time * 1000);

    });

}


async function downloadFiles() {

    console.log("Starting downloads...");

    await simulateDownload("File 1");

    await simulateDownload("File 2");

    await simulateDownload("File 3");

    console.log("All files downloaded!");

}

downloadFiles();


// ========================================
// ASSIGNMENT 3
// Display API posts on webpage using DOM
// ========================================

console.log("========================================");
console.log("ASSIGNMENT 3 - DOM API DISPLAY");
console.log("========================================");


// Create heading
let heading = document.createElement("h2");
heading.innerText = "Posts from Fake API";

document.body.appendChild(heading);


// Create container
let postContainer = document.createElement("div");

document.body.appendChild(postContainer);


async function displayPosts() {

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        let posts = await response.json();

        // Display first 10 posts
        posts.slice(0, 10).forEach(function(post) {

            let postDiv = document.createElement("div");

            postDiv.style.border = "1px solid #ccc";
            postDiv.style.padding = "10px";
            postDiv.style.margin = "10px 0";

            postDiv.innerHTML = `
                <h3>${post.id}. ${post.title}</h3>
                <p>${post.body}</p>
            `;

            postContainer.appendChild(postDiv);

        });

    } catch (error) {

        console.error("Error:", error);

    }

}

displayPosts();


// ========================================
// ASSIGNMENT 4
// Simulate weather information
// ========================================

console.log("========================================");
console.log("ASSIGNMENT 4 - WEATHER");
console.log("========================================");


function getWeatherData(city) {

    return new Promise(function(resolve) {

        setTimeout(function() {

            let weather = {
                city: city,
                temperature: 32,
                condition: "Sunny"
            };

            resolve(weather);

        }, 2000);

    });

}


async function getWeather(city) {

    console.log(
        `Fetching weather for ${city}...`
    );

    try {

        let weather = await getWeatherData(city);

        console.log(
            `City: ${weather.city}`
        );

        console.log(
            `Temperature: ${weather.temperature}°C`
        );

        console.log(
            `Condition: ${weather.condition}`
        );

    } catch (error) {

        console.error("Error:", error);

    }

}


getWeather("Chennai");
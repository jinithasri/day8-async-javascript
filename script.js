// ========================================
// DAY 8 - ASYNC JAVASCRIPT
// Callbacks, Promises, Async/Await
// ========================================


// ========================================
// 1. ASYNCHRONOUS JAVASCRIPT
// ========================================

console.log("===== ASYNC JAVASCRIPT =====");

console.log("Start");

setTimeout(function() {
    console.log("Hello after 2 seconds");
}, 2000);

console.log("End");


// ========================================
// PRACTICE TASK 1
// One -> Two -> Three
// ========================================

console.log("===== PRACTICE TASK 1 =====");

console.log("One");

setTimeout(function() {
    console.log("Two");
}, 1000);

setTimeout(function() {
    console.log("Three");
}, 3000);


// ========================================
// 2. CALLBACKS
// ========================================

console.log("===== CALLBACKS =====");

function greet(name, callback) {

    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Jini", sayBye);


// ========================================
// PRACTICE TASK 2
// Homework Callback
// ========================================

console.log("===== PRACTICE TASK 2 =====");

function doHomework(subject, callback) {

    console.log("Homework done for " + subject);

    callback();
}

function homeworkFinished() {
    console.log("Callback executed!");
}

doHomework("JavaScript", homeworkFinished);


// ========================================
// CALLBACK HELL EXAMPLE
// ========================================

console.log("===== CALLBACK HELL =====");

setTimeout(function() {

    console.log("Step 1");

    setTimeout(function() {

        console.log("Step 2");

        setTimeout(function() {

            console.log("Step 3");

        }, 1000);

    }, 1000);

}, 1000);


// ========================================
// 3. PROMISES
// ========================================

console.log("===== PROMISE =====");

let promise = new Promise(function(resolve, reject) {

    let success = true;

    if (success) {
        resolve("Task completed");
    } else {
        reject("Task failed");
    }

});

promise
    .then(function(result) {
        console.log(result);
    })
    .catch(function(error) {
        console.log(error);
    });


// ========================================
// PROMISE WITH setTimeout
// ========================================

function fetchData() {

    return new Promise(function(resolve, reject) {

        setTimeout(function() {
            resolve("Data received");
        }, 2000);

    });

}

fetchData()
    .then(function(message) {
        console.log(message);
    })
    .catch(function(error) {
        console.log("Error:", error);
    });


// ========================================
// PRACTICE TASK 3
// Download Complete after 3 seconds
// ========================================

console.log("===== PRACTICE TASK 3 =====");

let downloadPromise = new Promise(function(resolve, reject) {

    setTimeout(function() {
        resolve("Download Complete");
    }, 3000);

});

downloadPromise.then(function(message) {
    console.log(message);
});


// ========================================
// 4. ASYNC / AWAIT
// ========================================

console.log("===== ASYNC / AWAIT =====");

function getData() {

    return new Promise(function(resolve) {

        setTimeout(function() {
            resolve("Data loaded");
        }, 2000);

    });

}

async function showData() {

    console.log("Fetching...");

    let data = await getData();

    console.log(data);
}

showData();


// ========================================
// PRACTICE TASK 4
// fetchUser()
// ========================================

console.log("===== PRACTICE TASK 4 =====");

function getUser() {

    return new Promise(function(resolve) {

        setTimeout(function() {
            resolve("User data received");
        }, 2000);

    });

}

async function fetchUser() {

    let user = await getUser();

    console.log(user);
}

fetchUser();


// ========================================
// 5. ERROR HANDLING
// ========================================

console.log("===== ERROR HANDLING =====");

function getUserData() {

    return new Promise(function(resolve, reject) {

        let success = true;

        if (success) {
            resolve("User information loaded");
        } else {
            reject("Failed to load user information");
        }

    });

}

async function showUser() {

    try {

        let user = await getUserData();

        console.log(user);

    } catch (error) {

        console.error("Error:", error);

    }

}

showUser();


// ========================================
// 6. FAKE API DATA FETCHER
// Using Async/Await
// ========================================

console.log("===== FAKE API DATA FETCHER =====");

async function loadUsers() {

    try {

        console.log("Fetching users...");

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        let users = await response.json();

        console.log("Users received:");

        users.forEach(function(user) {

            console.log(
                `${user.name} - ${user.email}`
            );

        });

    } catch (error) {

        console.error("Error fetching users:", error);

    }

}

loadUsers();
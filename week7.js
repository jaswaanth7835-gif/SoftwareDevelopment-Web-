// let student = {
//     "name":"jaswaanth",
//     "Age":"18",
//     "Subjects":["javascript", "css", "html"]
// };

// console.log(student.Sunbjects);
// let student2=JSON.stringify(student);
// console.log(student2);

// let student3 = JSON.parse(student2);
// console.log(student3.name)


// // let product = {
// //     "name":["gal bunies", "senidu", "chamath"],
// //     "Price":["150", "0", "50"],
// //     "category":["bun", "human"],
// //     "stock":["5", "150", "2"]
// // };

// // console.log(product.stock>0)
    
// let car= {
//     "brand":["toyota", "audi", "rolls royce"],
//     "model":["suv", "coupe", "sports"],
//     "year":["1997", "2000", "2025"]

// }


// let settings = {
//     theme:"Dark",
//     fontSize:"16px"
// }

// localStorage.setItem("userSettings",
//     JSON.stringify(settings));



// let saved = 
// localStorage.getItem("userSettings");
// console.log(JSON.parse(saved));


function SaveFood() {
    console.log("Food Saved")
}

function SaveFood() {
    const inputs = document.querySelectorAll(".input");
    const order = inputs[0].value;
    const payable = inputs[1].value;

    const foodData = {
        order: order,
        payable: payable
    };

    // Save in local storage
    localStorage.setItem("food", JSON.stringify(foodData));

    console.log("Food saved to local storage:", foodData);

    // Display on the page
    displayFood();
}

// Function to display food from localStorage
function displayFood() {
    const displayDiv = document.getElementById("displayFood");

    // Get saved food
    const savedFood = JSON.parse(localStorage.getItem("food"));

    if (savedFood) {
        displayDiv.innerHTML = `Order: ${savedFood.order}, Payable: ${savedFood.payable}`;
    } else {
        displayDiv.innerHTML = "No food saved yet.";
    }
}

// Call displayFood on page load to show existing saved food
window.onload = displayFood;






const main = document.getElementById("content");
const division = document.createElement("div");

division.innerHTML = "";

for (let index = 0; index < 9; index++) {
    division.innerHTML += ` 
   
        <div 
             class="clickIcon flex justify-between items-center px-5 py-3 transition-colors duration-500 ease-in-out">
            <p>1️⃣ Tổng số dương</p>
            <i class="fa-solid fa-chevron-down transition-transform duration-500"></i>
        </div>
        <div
             class="displayDiv mt-3 px-5 max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-in-out">
            <p class="px-3 py-4 border-l-4 border-blue-300 rounded-md shadow-md">
                💡Gợi ý: Làm tương tự demo đã học trên lớp
            </p>
            <button
                id="calcu"
                class="px-20 py-3 mt-5 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-300 active:scale-95 active:bg-blue-700 transition-all duration-200">
                Tính
            </button>
            <p id="results" 
               class="px-3 py-3 mt-5 mb-10 bg-green-100 rounded-md shadow-lg">👉 </p>
        </div>
    
`
}

main.appendChild(division);

const clickIcons = document.querySelectorAll(".clickIcon");
const displayDiv = document.querySelectorAll(".displayDiv");

clickIcons.forEach((clickIcon) => {
    const displayDiv = clickIcon.nextElementSibling; // the next div after header
    const icon = clickIcon.querySelector("i");

    clickIcon.addEventListener("click", () => {
        if (!clickIcon.classList.contains("bg-blue-100")) {
            clickIcon.classList.add("bg-blue-100");
            displayDiv.classList.remove("max-h-0", "opacity-0");
            displayDiv.classList.add("max-h-[500px]", "opacity-100");
            icon.classList.add("rotate-180");
        } else {
            clickIcon.classList.remove("bg-blue-100");
            displayDiv.classList.remove("max-h-[500px]", "opacity-100");
            displayDiv.classList.add("max-h-0", "opacity-0");
            icon.classList.remove("rotate-180");
        }
    });
});

// thêm số
const buttonAdd = document.getElementById("buttonAdd");
let arrayAddNumber = new Array();
const kq = document.getElementById("ketQua");

buttonAdd.onclick = function () {
    const enterNumber = Number(document.getElementById("nhapN").value);

    arrayAddNumber.push(enterNumber);
    kq.innerHTML = "👉 " + arrayAddNumber.join(",");


}

// tổng các số dương
document.getElementById("calcu").onclick = function () {

    let sum = 0;
    for (let number of arrayAddNumber) {
        if (number > 0) {
            sum += number;
        }
    }
    displayDiv[0].querySelector("#results").innerHTML = "👉 " + sum;
}


// đếm số dương
clickIcons[1].querySelector("p").innerHTML = `<p>2️⃣ Đếm số dương</p>`;
displayDiv[1].querySelector("button").innerHTML = "Thêm số";
displayDiv[1].querySelector("#calcu").onclick = function () {
    count = 0;
    for (let number of arrayAddNumber) {
        if (number > 0) {
            count++;
        }
    }
    displayDiv[1].querySelector("#results").innerHTML = "👉 " + count;
}

// tìm số nhỏ nhất
clickIcons[2].querySelector("p").innerHTML = `<p>3️⃣ Tìm số nhỏ nhất</p>`;
displayDiv[2].querySelector("button").innerHTML = " Tìm số nhỏ nhất";
displayDiv[2].querySelector("#calcu").onclick = function () {

    if (arrayAddNumber.length === 0) return undefined; // nếu mảng rỗng thì trả về undefined
    let min = arrayAddNumber[0];
    for (let i = 1; i < arrayAddNumber.length; i++) {
        if (arrayAddNumber[i] < min) {
            min = arrayAddNumber[i];
        }
    }

    displayDiv[2].querySelector("#results").innerHTML = "👉 " + min;
}

// tìm số chẵn cuối cùng
clickIcons[3].querySelector("p").innerHTML = `<p>4️⃣ Tìm số chẵn cuối cùng</p>`;
displayDiv[3].querySelector("button").innerHTML = " Tìm số chẵn";
displayDiv[3].querySelector("#calcu").onclick = function () {

    let lastEven = null;
    for (let i = arrayAddNumber.length - 1; i >= 0; i--) {
        if (arrayAddNumber[i] % 2 === 0) {
            lastEven = arrayAddNumber[i];
            break;
        }
    }

    if (lastEven !== null) {
        displayDiv[3].querySelector("#results").innerHTML = "👉 " + lastEven;
    } else {
        displayDiv[3].querySelector("#results").innerHTML = "👉 Không có số chẵn";
    }
}

// đổi chổ
clickIcons[4].querySelector("p").innerHTML = `<p>5️⃣ Đổi chổ</p>`;
displayDiv[4].querySelector("button").innerHTML = " Đổi chổ";
const p = displayDiv[4].querySelector("#results");
// create input 1
const input1 = document.createElement("input");
input1.placeholder = "Nhập vị trí 1";
// create input 2
const input2 = document.createElement("input");
input2.placeholder = "Nhập vị trí 2";

displayDiv[4].insertBefore(input1, p);
displayDiv[4].insertBefore(input2, p);

let arrTagInput = displayDiv[4].getElementsByTagName('input');

// hoán đổi
function swap(array, index1, index2) {
    // kiểm tra index hợp lệ
    if (index1 < 0 || index1 >= array.length ||
        index2 < 0 || index2 >= array.length) {
        console.log("Index không hợp lệ");
        return array;
    }

    // hoán đổi
    let temp = array[index1];
    array[index1] = array[index2];
    array[index2] = temp;

    return array;
}

displayDiv[4].querySelector("#calcu").onclick = function () {



    const index1 = Number(arrTagInput[0].value);
    const index2 = Number(arrTagInput[1].value);

    // copy mảng gốc
    const copiedArray = [...arrayAddNumber];
    const swapped = swap(copiedArray, index1, index2);

    displayDiv[4].querySelector("#results").innerHTML = "👉 " + swapped;
}


// sắp xếp tăng dần
clickIcons[5].querySelector("p").innerHTML = `<p>6️⃣ Sắp xếp tăng dần`;
displayDiv[5].querySelector("button").innerHTML = " Sắp xếp";


function sortAscending(array) {
    return array.sort((a, b) => a - b);
}

displayDiv[5].querySelector("#calcu").onclick = function () {

    const sortedArray  = sortAscending(arrayAddNumber);

    displayDiv[5].querySelector("#results").innerHTML = "👉 " + sortedArray ;
}

// tìm số nguyên tố đầu tiên
clickIcons[6].querySelector("p").innerHTML = `<p>7️⃣ Tìm số nguyên tố đầu tiên`;
displayDiv[6].querySelector("button").innerHTML = " Tìm số nguyên tố";

// Hàm kiểm tra số nguyên tố
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Hàm tìm số nguyên tố đầu tiên trong mảng
function findFirstPrime(array) {
    for (let number of array) {
        if (isPrime(number)) {
            return number;
        }
    }
    return -1; // Không có số nguyên tố
}

displayDiv[6].querySelector("#calcu").onclick = function () {

    const firstPrime = findFirstPrime(arrayAddNumber);

    displayDiv[6].querySelector("#results").innerHTML = "👉 " + firstPrime ;
}

// đếm số nguyên
clickIcons[7].querySelector("p").innerHTML = `<p>8️⃣ Đếm số nguyên`;
displayDiv[7].querySelector("button").innerHTML = " Đếm số nguyên";

// Hàm kiểm tra số nguyên tố
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Hàm đếm số nguyên tố trong mảng
function countPrimes(array) {
    let count = 0;
    for (let number of array) {
        if (isPrime(number)) {
            count++;
        }
    }
    return count;
}

// Ví dụ
let arr = [2, 4, 5, 8, 11, 15, 17];
console.log(countPrimes(arr)); // 👉 4 (các số: 2, 5, 11, 17)

displayDiv[7].querySelector("#calcu").onclick = function () {

    const countPrime = countPrimes(arrayAddNumber);

    displayDiv[7].querySelector("#results").innerHTML = "👉 " + countPrime ;
}

// so sánh số lượng số âm và dư8ng
clickIcons[8].querySelector("p").innerHTML = `<p>9️⃣ So sánh số lượng số âm và dư8ng`;
displayDiv[8].querySelector("button").innerHTML = " So sánh";

function compareNegativePositive(array) {
    let countNegative = 0;
    let countPositive = 0;

    for (let num of array) {
        if (num > 0) {
            countPositive++;
        } else if (num < 0) {
            countNegative++;
        }
    }

    if (countPositive > countNegative) {
        return "Số dương nhiều hơn";
    } else if (countNegative > countPositive) {
        return "Số âm nhiều hơn";
    } else {
        return "Số âm và số dương bằng nhau";
    }
}

// Ví dụ
// let arr = [1, -2, 3, -4, 5, 0];
console.log(compareNegativePositive(arr)); 
// 👉 "Số dương nhiều hơn"

displayDiv[8].querySelector("#calcu").onclick = function () {

    const compare = compareNegativePositive(arrayAddNumber);

    displayDiv[8].querySelector("#results").innerHTML = "👉 " + compare ;
}



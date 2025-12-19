// Xây dựng 1 hàm tính tổng hai số nguyên

function handleTotal(firstNumber, secondNumber) {
  // Xử lý các logic nghiệp vụ
  console.log("Sum = ", firstNumber + secondNumber);

  // Trả về kết quả cho hàm (từ khóa return là bắt buộc để trả về giá trị cho hàm)
  return firstNumber + secondNumber;
}

// Để cho hàm được thực thi => Thì bắt buộc phải gọi hàm (call function)
console.log("Sum = ", handleTotal(20, 20)); // 20 <=> firstNumber, 20 <=> secondNumber

// Gọi hàm và lấy kết quả trả về
const result = handleTotal(30, 50);

console.log("Result = ", result);

// Phương thức forEach()
const numbers = [1, 2, 3, 4, 5, 6, 7];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
  if (numbers[i] === 2) {
    break;
  }
}

numbers.forEach(function (element, index, array) {
  console.log("element - index - array", element, index, array);
});

// Hàm filter(): Được sử dụng để duyệt qua các phần tử của mảng
// Trả về 1 mảng mới có các phần tử thỏa mãn các điều kiện
/// Bài toán: cho 1 mảng số nguyên A, hãy lọc các số chẵn và trả về 1 mảng các số
/// chẵn trong mảng A
const firstArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// Output: newArray = [2,4,6,8,10]

// Cách 1: Cách thông thường
// const newArray = [];

// for (let i = 0; i < firstArray.length; i++) {
//   if (firstArray[i] % 2 === 0) {
//     // Thêm phần tử chia hết cho 2 vào trong mảng newArray
//     newArray.push(firstArray[i]);
//   }
// }

// Cách 2: Sử dụng hàm filter()
const newArray = firstArray.filter(function (element, index, array) {
  // Kiểm tra điều kiện
  return element % 2 === 0;
});

console.log("newArray = ", newArray);

// Để tương tác, thay đổi được phần tử trong DOM => Lấy ra được phần tử đó

// Lấy ra các phần tử trong DOM thông qua id, class, selector,...
const heading_1 = document.getElementById("heading-1");
console.log("heading_1: ", heading_1);

const box = document.querySelectorAll(".box");
console.log("box:", box);

function handleClick() {
  console.log("Clicked");
}

// Lấy ra phần tử của button thêm
const btnAdd = document.querySelector("#btn-add");

btnAdd.onclick = function () {
  console.log("Đã nhấn nút thêm");
};

const btnEdit = document.querySelector("#btn-edit");

btnEdit.addEventListener("click", function () {
  console.log("Button edit được thực thi");
});

// Lấy giá trị trong input
function handleChange(event) {
  console.log("Changed: ", event.target.value);
}

const users = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "nva@gmail.com",
    password: "123456",
  },
  {
    id: 2,
    name: "Nguyễn Văn B",
    email: "nvb@gmail.com",
    password: "123456",
  },
  {
    id: 3,
    name: "Nguyễn Văn C",
    email: "nvc@gmail.com",
    password: "123456",
  },
];

// Bắt sự kiện submit form
function handleSubmit(event) {
  // Ngăn chặn sự kiện mặc định có trong Form
  event.preventDefault();
  console.log("Form submited...");

  // Lấy thông tin từ Form
  const emailInputElement = document.querySelector("#email-input");
  const passwordInputElement = document.querySelector("#password-input");
  const emailErrorElement = document.querySelector("#email-error");
  const passwordErrorElement = document.querySelector("#password-error");

  // Gộp các dữ liệu từ Form thành 1 đối tượng
  //   const userInfo = {
  //     email: emailInputElement.value,
  //     password: passwordInputElement.value,
  //   };

  //   Validate dữ liệu
  if (!emailInputElement.value) {
    // Hiển thị lỗi của email
    emailErrorElement.style.display = "block";
  } else {
    // Ẩn lỗi của email
    emailErrorElement.style.display = "none";
  }

  if (!passwordInputElement.value) {
    // Hiển thị lỗi của password
    passwordErrorElement.style.display = "block";
  } else {
    // Ẩn lỗi của password
    passwordErrorElement.style.display = "none";
  }

  // Kiểm tra bắt buộc email và password phải có dữ liệu
  if (emailInputElement.value && passwordInputElement.value) {
    // Biến cờ (flag) để lưu trữ trạng thái thành công hoặc thất bại
    let isLoginSuccessFull = false;

    //   Kiểm tra dữ liệu lấy từ Form với mảng users
    for (let i = 0; i < users.length; i++) {
      if (
        users[i].email === emailInputElement.value &&
        users[i].password === passwordInputElement.value
      ) {
        console.log("Đăng nhập thành công.");

        // Cập nhật lại trạng thái của biến loginSuccessFull
        isLoginSuccessFull = true;

        break; // Thoát ra khỏi vòng lặp
      }
    }

    // Kiểm tra trạng thái đăng nhập
    if (!isLoginSuccessFull) {
      console.log("Email hoặc mật khẩu không đúng.");
    }
  }
}

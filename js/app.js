function calculateProfit() {

  // รายรับ
  let income =
    Number(
      document.getElementById("income").value
    );

  // ค่าใช้จ่าย
  let material =
    Number(
      document.getElementById("material").value
    );

  let labor =
    Number(
      document.getElementById("labor").value
    );

  let utility =
    Number(
      document.getElementById("utility").value
    );

  let ads =
    Number(
      document.getElementById("ads").value
    );

  let other =
    Number(
      document.getElementById("other").value
    );

  // ต้นทุนรวม
  let totalCost =
    material +
    labor +
    utility +
    ads +
    other;

  // กำไรขั้นต้น
  // ใช้เฉพาะต้นทุนสินค้า
  let grossProfit =
    income - material;

  // กำไรสุทธิ
  // ใช้ค่าใช้จ่ายทั้งหมด
  let netProfit =
    income - totalCost;

  // แสดงผล
  document.getElementById("totalCost").innerText =
    totalCost.toLocaleString();

  document.getElementById("grossProfit").innerText =
    grossProfit.toLocaleString();

const netProfitElement =
  document.getElementById("netProfit");

netProfitElement.innerText =
  netProfit.toLocaleString();

// กำหนดสี
if (netProfit >= 0) {

    netProfitElement.className =
    "text-success";

} else {

    netProfitElement.className =
    "text-danger";

}
}


//    Auto Calculate
// เลือก input ทุกตัว
const inputs =
  document.querySelectorAll("input");

// loop ใส่ event
inputs.forEach(input => {

  input.addEventListener(
    "input",
    calculateProfit
  );

});
function resetForm() {

  // reset input
  document.getElementById("income").value = 0;

  document.getElementById("material").value = 0;

  document.getElementById("labor").value = 0;

  document.getElementById("utility").value = 0;

  document.getElementById("ads").value = 0;

  document.getElementById("other").value = 0;

  // reset result
  document.getElementById("totalCost").innerText = 0;

  document.getElementById("grossProfit").innerText = 0;

  document.getElementById("netProfit").innerText = 0;

  // reset สี
  document.getElementById("netProfit").className = "";

}


 const button = document.querySelector('.btn');
 button.addEventListener('click', calculateAmount);

// const btnTip = document.querySelector('.AddTip');
// btnTip.addEventListener('click', showTip);

// function showTip(e){
//     e.preventDefault();
//     tip.style.display = 'block';
// }


 function calculateAmount(e){
     e.preventDefault();
     const bill = document.querySelector('.bill').value;
     const people = document.querySelector('.people').value;
     const tip = document.querySelector('#tip').value;
     if(bill === ''|| people === '' || people < 1){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please enter your information!",
          });
     }

     let amountPrPerson = bill / people ;
     let tipPrPerson = (bill * tip) / people;
     let totalSum = amountPrPerson + tipPrPerson;
     console.log(totalSum);

     document.querySelector('#dividedBill').textContent = amountPrPerson.toFixed(2);
     document.querySelector('#dividedTip').textContent = tipPrPerson.toFixed(2);
     document.querySelector('#billandTip').textContent = totalSum.toFixed(2);
 }

 
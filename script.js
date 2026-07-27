let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let myChart;

function addTransaction() {

    const text = document.getElementById("text").value;
    const amount = document.getElementById("amount").value;


    if (text === "" || amount === "") {
        alert("Please enter description and amount");
        return;
    }


    const category = document.getElementById("category").value;


const transaction = {
    id: Date.now(),
    text: text,
    amount: Number(amount),
    category: category,
    date: new Date().toLocaleString()
};


    transactions.push(transaction);
    saveTransactions();


    updateDisplay();


    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";

}



function updateDisplay() {

    const list = document.getElementById("list");

    list.innerHTML = "";


    transactions.forEach(function(transaction) {

        const li = document.createElement("li");

        li.innerHTML = `
    <strong>${transaction.text}</strong> : $${transaction.amount}
<br>
Category: ${transaction.category}
    <br>
    <small>${transaction.date}</small>

    <br>

    <button onclick="editTransaction(${transaction.id})">
        Edit
    </button>

    <button onclick="deleteTransaction(${transaction.id})">
        Delete
    </button>
`;

        list.appendChild(li);

    });



    const income = transactions
        .filter(transaction => transaction.amount > 0)
        .reduce((total, transaction) => total + transaction.amount, 0);



    const expense = transactions
        .filter(transaction => transaction.amount < 0)
        .reduce((total, transaction) => total + transaction.amount, 0);



    const balance = income + expense;



    document.getElementById("income").innerText =
        "$" + income;


    document.getElementById("expense").innerText =
        "$" + Math.abs(expense);


    document.getElementById("balance").innerText =
        "$" + balance;
        createChart(income, Math.abs(expense));


}
function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction){

        return transaction.id !== id;

    });
    saveTransactions();


    updateDisplay();

}
function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}
updateDisplay();
function createChart(income, expense) {

    const ctx = document.getElementById("expenseChart");

    if(myChart){
        myChart.destroy();
    }


    myChart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: [
                "Income",
                "Expense"
            ],

            datasets: [{
                data: [
                    income,
                    expense
                ]
            }]

        }

    });

}
function toggleDarkMode() {

    document.body.classList.toggle("dark");

}
function editTransaction(id) {

    let transaction = transactions.find(function(item){

        return item.id === id;

    });


    let newText = prompt(
        "Enter new description",
        transaction.text
    );


    let newAmount = prompt(
        "Enter new amount",
        transaction.amount
    );


    if(newText !== null && newAmount !== null){

        transaction.text = newText;
        transaction.amount = Number(newAmount);


        saveTransactions();

        updateDisplay();

    }

}
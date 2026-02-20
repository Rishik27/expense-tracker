const balanceRem = document.getElementById("balance");
const incomeAmount = document.getElementById("income-amount");
const expenseAmount = document.getElementById("expense-amount");
const transactionList = document.getElementById("transaction-list");
const transactionForm = document.getElementById("transaction-form");
const desc = document.getElementById("description");
const amountRem = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionForm.addEventListener("submit", addTransaction);

function addTransaction(e) {
    e.preventDefault();

    const description = desc.value.trim();
    const amount = parseFloat(amountRem.value);


    transactions.push({
        id: Date.now(),
        description,
        amount,
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();

    transactionForm.reset();
}

function updateTransactionList() {
  transactionList.innerHTML = "";

  const sortedTransactions = [...transactions].reverse();

  sortedTransactions.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);
    transactionList.appendChild(transactionEl);
  });
}

function createTransactionElement(transaction) {
  const li = document.createElement("li");
  li.classList.add("transaction");
  li.classList.add(transaction.amount > 0 ? "income" : "expense");

  li.innerHTML = `
    <span>${transaction.description}</span>
    <span>
  
    ${formatCurrency(transaction.amount)}
      <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </span>
  `;

  return li;
}

function updateSummary(){
    const balance = transactions.reduce((acc, transaction)=> acc + transaction.amount , 0);

    const income = transactions.filter((transaction)=> transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

    const expense = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);


    balanceRem.textContent = formatCurrency(balance);
    incomeAmount.textContent = formatCurrency(income);
    expenseAmount.textContent = formatCurrency(expense);
}

function formatCurrency(number) {
    return new Intl.NumberFormat("en-US", {
        style:"currency",
        currency: "USD",
    }).format(number);
}

function removeTransaction(id){
    transactions = transactions.filter((transaction) => transaction.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();
}

updateTransactionList();
updateSummary();
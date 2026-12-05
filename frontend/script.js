
// Get HTML elements
const expenseForm = document.getElementById("expenseForm");
const expenseTable = document.getElementById("expenseTable");
const transactionList = document.getElementById("transactionList");

const totalExpenses = document.getElementById("totalExpenses");
const monthlyExpenses = document.getElementById("monthlyExpenses");
const transactionCount = document.getElementById("transactionCount");

const addButton = document.getElementById("addButton");

// Sample expenses for testing
let expenses = JSON.parse(localStorage.getItem("expenses")) || [
    {
        id: 1,
        amount: 200,
        description: "Breakfast",
        category: "Food",
        date: "2026-12-02",
        payment: "UPI"
    },
    {
        id: 2,
        amount: 80,
        description: "Auto fare",
        category: "Transport",
        date: "2026-12-03",
        payment: "Cash"
    },
    {
        id: 3,
        amount: 750,
        description: "Clothes",
        category: "Shopping",
        date: "2026-12-04",
        payment: "UPI"
    }
];

// Format amount in Indian currency
function formatAmount(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Save expenses in browser
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Calculate dashboard totals
function updateSummary() {

    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount), 0
    );

    const now = new Date();

    const monthlyTotal = expenses
        .filter(expense => {
            const date = new Date(expense.date + "T00:00:00");

            return date.getMonth() === now.getMonth() &&
                date.getFullYear() === now.getFullYear();
        })
        .reduce((sum, expense) => sum + Number(expense.amount), 0);

    totalExpenses.textContent = formatAmount(total);
    monthlyExpenses.textContent = formatAmount(monthlyTotal);
    transactionCount.textContent = expenses.length;
}

// Display all transactions
function displayExpenses() {

    expenseTable.innerHTML = "";
    transactionList.innerHTML = "";

    expenses.forEach(expense => {

        // Create table row
        const row = document.createElement("tr");

        const values = [
            expense.description,
            expense.category,
            expense.date,
            expense.payment,
            formatAmount(expense.amount)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Action buttons
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editExpense(expense.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteExpense(expense.id));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        expenseTable.appendChild(row);

        // Recent transaction
        const item = document.createElement("div");
        item.className = "transaction-item";

        const details = document.createElement("div");

        const description = document.createElement("strong");
        description.textContent = expense.description;

        const category = document.createElement("small");
        category.textContent = expense.category;

        details.append(description, document.createElement("br"), category);

        const amount = document.createElement("strong");
        amount.textContent = formatAmount(expense.amount);

        item.append(details, amount);
        transactionList.appendChild(item);
    });

    if (expenses.length === 0) {
        expenseTable.innerHTML =
            "<tr><td colspan='6'>No expenses added yet.</td></tr>";

        transactionList.textContent = "No recent transactions.";
    }

    updateSummary();
    updateChart();
}
function updateChart() {

    const categoryTotals = {};

    expenses.forEach(expense => {
        categoryTotals[expense.category] =
            (categoryTotals[expense.category] || 0) +
            Number(expense.amount);
    });

    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);

    const ctx = document.getElementById("expenseChart");

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#7160d9", "#49b6a3", "#f2b45c",
                    "#e87585", "#6b9ee8", "#9b85c9",
                    "#85b6a0", "#a5a5bb"
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

// Add a new expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const expense = {
        id: Date.now(),
        amount: Number(document.getElementById("amount").value),
        description: document.getElementById("description").value.trim(),
        category: document.getElementById("category").value,
        date: document.getElementById("date").value,
        payment: document.getElementById("payment").value
    };

    if (
        !Number.isFinite(expense.amount) ||
        expense.amount <= 0 ||
        !expense.description ||
        !expense.category ||
        !expense.date ||
        !expense.payment
    ) {
        alert("Please enter valid expense details.");
        return;
    }

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();

    alert("Expense added successfully!");
});

// Delete an expense
function deleteExpense(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    expenses = expenses.filter(expense => expense.id !== id);

    saveExpenses();
    displayExpenses();
}

// Edit an expense
function editExpense(id) {

    const expense = expenses.find(item => item.id === id);

    if (!expense) return;

    const newAmount = prompt("Enter new amount:", expense.amount);

    if (newAmount === null) return;

    const amount = Number(newAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid positive amount.");
        return;
    }

    const newDescription = prompt(
        "Enter new description:", expense.description
    );

    if (newDescription === null) return;

    if (!newDescription.trim()) {
        alert("Description cannot be empty.");
        return;
    }

    expense.amount = amount;
    expense.description = newDescription.trim();

    saveExpenses();
    displayExpenses();

    alert("Expense updated successfully!");
}

// Create category chart
let expenseChart = null;

function updateChart() {

    const categoryTotals = {};

    expenses.forEach(expense => {
        categoryTotals[expense.category] =
            (categoryTotals[expense.category] || 0) +
            Number(expense.amount);
    });

    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);

    const ctx = document.getElementById("expenseChart");

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(ctx, {
        type: "doughnut",

        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#7160d9",
                    "#49b6a3",
                    "#f2b45c",
                    "#e87585",
                    "#6b9ee8",
                    "#9b85c9",
                    "#85b6a0",
                    "#a5a5bb"
                ],
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

// Scroll to expense form
addButton.addEventListener("click", function() {
    document.getElementById("add-expense").scrollIntoView({
        behavior: "smooth"
    });
});

// Display initial data
displayExpenses();

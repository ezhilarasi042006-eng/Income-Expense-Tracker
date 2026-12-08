// ==============================
// 1. GET HTML ELEMENTS
// ==============================

const transactionForm = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transaction-list");
const emptyState = document.getElementById("empty-state");

const totalIncome = document.getElementById("total-income");
const totalExpenses = document.getElementById("total-expenses");
const totalBalance = document.getElementById("total-balance");

const filterType = document.getElementById("filter-type");
const filterCategory = document.getElementById("filter-category");

const errorMessage = document.getElementById("error-message");


// ==============================
// 2. INITIALIZE TRANSACTIONS
// ==============================

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let editingTransactionId = null;
// ==============================
// 3. ADD NEW TRANSACTION
// ==============================

transactionForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Form Validation

    if (
        description === "" ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        type === "" ||
        category === "" ||
        date === ""
    ) {
        errorMessage.textContent = "Please fill all fields with valid details.";
        return;
    }

    errorMessage.textContent = "";

    // Create Transaction Object

    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category,
        date
    };

    // Add or Update Transaction

if (editingTransactionId !== null) {

    transactions = transactions.map((t) => {

        if (t.id === editingTransactionId) {
            return {
                ...transaction,
                id: editingTransactionId
            };
        }

        return t;
    });

    editingTransactionId = null;

} else {

    transactions.push(transaction);

}

    // Clear Form and Reset Button

transactionForm.reset();

editingTransactionId = null;

document.querySelector(".add-btn").textContent = "Add Transaction";

    alert("Transaction added successfully!");


    // Save to LocalStorage

    localStorage.setItem("transactions", JSON.stringify(transactions));
    renderTransactions();
    updateSummary();
    updateCategorySummary();

});
// ==============================
// 4. DISPLAY TRANSACTIONS
// ==============================


function renderTransactions() {

    // Clear previous transaction list
    transactionList.innerHTML = "";
    // Get selected filter values
const selectedType = filterType.value;
const selectedCategory = filterCategory.value;

// Filter transactions
const filteredTransactions = transactions.filter((transaction) => {

    const typeMatch =
        selectedType === "all" || transaction.type === selectedType;

    const categoryMatch =
        selectedCategory === "all" || transaction.category === selectedCategory;

    return typeMatch && categoryMatch;
});

    // Check Empty State
    if (filteredTransactions.length === 0) {

        const emptyDiv = document.createElement("div");
        emptyDiv.id = "empty-state";

        const heading = document.createElement("h3");
        heading.textContent = "No Transactions Yet";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Add your first transaction to get started.";

        emptyDiv.appendChild(heading);
        emptyDiv.appendChild(paragraph);

        transactionList.appendChild(emptyDiv);

        return;
    }

    // Display Each Transaction
    filteredTransactions.forEach((transaction) => {

        const item = document.createElement("div");
        item.className = "transaction-item";

        const details = document.createElement("div");
        details.className = "transaction-details";

        const heading = document.createElement("h3");
        heading.textContent = transaction.description;

        const info = document.createElement("p");
        info.textContent = `${transaction.category} | ${transaction.date}`;

        details.appendChild(heading);
        details.appendChild(info);

        const amount = document.createElement("p");
        amount.className = "transaction-amount";

        if (transaction.type === "income") {
            amount.classList.add("income-amount");
            amount.textContent = `+₹${transaction.amount.toFixed(2)}`;
        } else {
            amount.classList.add("expense-amount");
            amount.textContent = `-₹${transaction.amount.toFixed(2)}`;
        }

        // Create Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        // Create Edit Button
const editButton = document.createElement("button");

editButton.textContent = "Edit";
editButton.className = "edit-btn";
// Edit Transaction
editButton.addEventListener("click", () => {

    editingTransactionId = transaction.id;

    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeInput.value = transaction.type;
    categoryInput.value = transaction.category;
    dateInput.value = transaction.date;

    errorMessage.textContent = "";

    document.querySelector(".add-btn").textContent = "Update Transaction";

    transactionForm.scrollIntoView({
        behavior: "smooth"
    });

});
        deleteButton.className = "delete-btn";

        // Delete Transaction
        deleteButton.addEventListener("click", () => {

            transactions = transactions.filter(
                (t) => t.id !== transaction.id
            );

            localStorage.setItem(
                "transactions",
                JSON.stringify(transactions)
            );

            renderTransactions();
            updateSummary();
            updateCategorySummary();

        });

        // Create Action Section
        const actions = document.createElement("div");
        actions.className = "transaction-actions";

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        // Add Elements to Transaction Item
        item.appendChild(details);
        item.appendChild(amount);
        item.appendChild(actions);

        transactionList.appendChild(item);

    });
}

// Display saved transactions when page loads
renderTransactions();
// ==============================
// 5. UPDATE FINANCIAL SUMMARY
// ==============================

function updateSummary() {

    const income = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = income - expenses;

    totalIncome.textContent = `₹${income.toFixed(2)}`;
    totalExpenses.textContent = `₹${expenses.toFixed(2)}`;
    totalBalance.textContent = `₹${balance.toFixed(2)}`;
}

// Calculate summary when page loads
updateSummary();
// Filter Event Listeners
filterType.addEventListener("change", renderTransactions);

filterCategory.addEventListener("change", renderTransactions);
// ==============================
// 6. DARK MODE TOGGLE
// ==============================


// ==============================
// 6. DARK MODE TOGGLE
// ==============================

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme preference
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "Light Mode";
} else {
    themeToggle.textContent = "Dark Mode";
}

// Change Theme
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");

    }

});
// ==============================
// 7. EXPORT TRANSACTIONS TO CSV
// ==============================

const exportButton = document.getElementById("export-csv");

exportButton.addEventListener("click", () => {

    // Check whether transactions exist
    if (transactions.length === 0) {
        alert("No transactions available to export!");
        return;
    }

    // CSV column headings
    const headers = [
        "Description",
        "Amount",
        "Type",
        "Category",
        "Date"
    ];

    // Convert transactions into CSV rows
    const rows = transactions.map(transaction => [
        transaction.description,
        transaction.amount,
        transaction.type,
        transaction.category,
        transaction.date
    ]);

    // Combine headings and transaction data
    const csvContent = [
        headers,
        ...rows
    ].map(row =>
        row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
    ).join("\n");

    // Create downloadable CSV file
    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "transactions.csv";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert("Transactions exported successfully!");

});
// ==============================
// 8. CATEGORY-WISE EXPENSE SUMMARY
// ==============================

function updateCategorySummary() {

    const categorySummary = document.getElementById("category-summary");

    // Clear previous summary
    categorySummary.innerHTML = "";

    // Get only expense transactions
    const expenses = transactions.filter(
        transaction => transaction.type === "expense"
    );

    // Calculate total for each category
    const categoryTotals = {};

    expenses.forEach(transaction => {

        if (categoryTotals[transaction.category]) {

            categoryTotals[transaction.category] += transaction.amount;

        } else {

            categoryTotals[transaction.category] = transaction.amount;

        }

    });

    // Display category totals
    for (const category in categoryTotals) {

        const item = document.createElement("div");

        item.className = "category-item";

        item.textContent =
            `${category}: ₹${categoryTotals[category].toFixed(2)}`;

        categorySummary.appendChild(item);

    }

}
// Display category summary when page loads
updateCategorySummary();
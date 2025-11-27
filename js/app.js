// Application State
const APP_STATE = {
    expenses: [],
    categories: {},
    currentDate: new Date(),
    editingExpenseId: null,
    isUpdating: false // Prevent concurrent updates
};

// Default Categories
const DEFAULT_CATEGORIES = {
    'Food & Dining': ['Groceries', 'Restaurants', 'Coffee & Snacks', 'Fast Food'],
    'Transportation': ['Fuel', 'Public Transport', 'Taxi/Uber', 'Parking', 'Vehicle Maintenance'],
    'Bills & Utilities': ['Electricity', 'Water', 'Internet', 'Phone', 'Rent/Mortgage'],
    'Entertainment': ['Movies', 'Games', 'Sports', 'Hobbies', 'Subscriptions'],
    'Shopping': ['Clothing', 'Electronics', 'Home & Garden', 'Personal Care'],
    'Healthcare': ['Medicine', 'Doctor Visits', 'Dental', 'Insurance'],
    'Education': ['Books', 'Courses', 'School Fees', 'Supplies'],
    'Other': ['Miscellaneous']
};

// Performance: Debounce utility for better INP
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance: RequestAnimationFrame wrapper for DOM updates
function scheduleUIUpdate(callback) {
    if (APP_STATE.isUpdating) return;
    APP_STATE.isUpdating = true;

    requestAnimationFrame(() => {
        callback();
        APP_STATE.isUpdating = false;
    });
}

// Initialize Application
function init() {
    loadFromLocalStorage();
    if (Object.keys(APP_STATE.categories).length === 0) {
        APP_STATE.categories = { ...DEFAULT_CATEGORIES };
        saveToLocalStorage();
    }
    setupEventListeners();
    setupMobileFeatures();
    updateUI();
}

// Local Storage Functions with error handling
function saveToLocalStorage() {
    try {
        localStorage.setItem('financeTrackerExpenses', JSON.stringify(APP_STATE.expenses));
        localStorage.setItem('financeTrackerCategories', JSON.stringify(APP_STATE.categories));
    } catch (e) {
        console.error('Failed to save to localStorage:', e);
    }
}

function loadFromLocalStorage() {
    try {
        const expenses = localStorage.getItem('financeTrackerExpenses');
        const categories = localStorage.getItem('financeTrackerCategories');

        if (expenses) {
            APP_STATE.expenses = JSON.parse(expenses);
        }
        if (categories) {
            APP_STATE.categories = JSON.parse(categories);
        }
    } catch (e) {
        console.error('Failed to load from localStorage:', e);
    }
}

// Date Formatting
function formatDate(date) {
    return date.toISOString().split('T')[0];
}

function formatDisplayDate(date) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Event Listeners
function setupEventListeners() {
    document.getElementById('expenseForm').addEventListener('submit', handleExpenseSubmit);
    document.getElementById('prevDay').addEventListener('click', () => changeDate(-1));
    document.getElementById('nextDay').addEventListener('click', () => changeDate(1));
    document.getElementById('todayBtn').addEventListener('click', goToToday);
    document.getElementById('dateSelector').addEventListener('change', handleDateSelectorChange);
    document.getElementById('category').addEventListener('change', handleCategoryChange);
    document.getElementById('cancelBtn').addEventListener('click', cancelEdit);
    document.getElementById('toggleCategoryForm').addEventListener('click', toggleCategoryForm);
    document.getElementById('addCategoryBtn').addEventListener('click', addNewCategory);

    // Event delegation for dynamically created buttons (better INP)
    document.getElementById('expenseList').addEventListener('click', handleExpenseListClick);
    document.getElementById('categoryList').addEventListener('click', handleCategoryListClick);
}

// Performance: Event delegation for expense list
function handleExpenseListClick(e) {
    const editBtn = e.target.closest('[data-action="edit"]');
    const deleteBtn = e.target.closest('[data-action="delete"]');

    if (editBtn) {
        const id = editBtn.getAttribute('data-id');
        editExpense(id);
    } else if (deleteBtn) {
        const id = deleteBtn.getAttribute('data-id');
        deleteExpense(id);
    }
}

// Performance: Event delegation for category list
function handleCategoryListClick(e) {
    const deleteBtn = e.target.closest('[data-action="delete-category"]');

    if (deleteBtn) {
        const categoryName = deleteBtn.getAttribute('data-category');
        deleteCategory(categoryName);
    }
}

// Mobile: Touch gestures for date navigation
function setupMobileFeatures() {
    const dateNav = document.getElementById('dateNavigation');
    let touchStartX = 0;
    let touchEndX = 0;

    dateNav.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    dateNav.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next day
                changeDate(1);
            } else {
                // Swipe right - previous day
                changeDate(-1);
            }
        }
    }
}

// Date Navigation
function changeDate(days) {
    APP_STATE.currentDate.setDate(APP_STATE.currentDate.getDate() + days);
    scheduleUIUpdate(() => updateUI());
}

function goToToday() {
    APP_STATE.currentDate = new Date();
    scheduleUIUpdate(() => updateUI());
}

function handleDateSelectorChange(e) {
    APP_STATE.currentDate = new Date(e.target.value + 'T00:00:00');
    scheduleUIUpdate(() => updateUI());
}

// Expense Functions
function handleExpenseSubmit(e) {
    e.preventDefault();

    const expense = {
        id: APP_STATE.editingExpenseId || Date.now().toString(),
        date: formatDate(APP_STATE.currentDate),
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        subcategory: document.getElementById('subcategory').value,
        description: document.getElementById('description').value
    };

    if (APP_STATE.editingExpenseId) {
        // Update existing expense
        const index = APP_STATE.expenses.findIndex(exp => exp.id === APP_STATE.editingExpenseId);
        APP_STATE.expenses[index] = expense;
        APP_STATE.editingExpenseId = null;
    } else {
        // Add new expense
        APP_STATE.expenses.push(expense);
    }

    saveToLocalStorage();
    resetForm();
    scheduleUIUpdate(() => updateUI());
}

function editExpense(id) {
    const expense = APP_STATE.expenses.find(exp => exp.id === id);
    if (!expense) return;

    APP_STATE.editingExpenseId = id;

    document.getElementById('amount').value = expense.amount;
    document.getElementById('category').value = expense.category;
    updateSubcategoryOptions(expense.category);
    document.getElementById('subcategory').value = expense.subcategory;
    document.getElementById('description').value = expense.description;

    document.getElementById('submitBtn').textContent = 'Update Expense';
    document.getElementById('submitBtn').classList.remove('bg-blue-500', 'hover:bg-blue-600');
    document.getElementById('submitBtn').classList.add('bg-orange-500', 'hover:bg-orange-600');
    document.getElementById('cancelBtn').classList.remove('hidden');

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteExpense(id) {
    if (!confirm('Are you sure you want to delete this expense?')) return;

    APP_STATE.expenses = APP_STATE.expenses.filter(exp => exp.id !== id);
    saveToLocalStorage();
    scheduleUIUpdate(() => updateUI());
}

function cancelEdit() {
    APP_STATE.editingExpenseId = null;
    resetForm();
}

function resetForm() {
    document.getElementById('expenseForm').reset();
    document.getElementById('submitBtn').textContent = 'Add Expense';
    document.getElementById('submitBtn').classList.remove('bg-orange-500', 'hover:bg-orange-600');
    document.getElementById('submitBtn').classList.add('bg-blue-500', 'hover:bg-blue-600');
    document.getElementById('cancelBtn').classList.add('hidden');
    document.getElementById('subcategory').innerHTML = '<option value="">Select subcategory...</option>';
}

// Category Functions
function handleCategoryChange(e) {
    const category = e.target.value;
    updateSubcategoryOptions(category);
}

function updateSubcategoryOptions(category) {
    const subcategorySelect = document.getElementById('subcategory');

    // Performance: Use DocumentFragment for better DOM manipulation
    const fragment = document.createDocumentFragment();
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select subcategory...';
    fragment.appendChild(defaultOption);

    if (category && APP_STATE.categories[category]) {
        APP_STATE.categories[category].forEach(sub => {
            const option = document.createElement('option');
            option.value = sub;
            option.textContent = sub;
            fragment.appendChild(option);
        });
    }

    // Single DOM update
    subcategorySelect.innerHTML = '';
    subcategorySelect.appendChild(fragment);
}

function toggleCategoryForm() {
    const container = document.getElementById('categoryFormContainer');
    container.classList.toggle('hidden');
}

function addNewCategory() {
    const categoryName = document.getElementById('newCategoryName').value.trim();
    const subcategoriesInput = document.getElementById('newSubcategoryName').value.trim();

    if (!categoryName) {
        alert('Please enter a category name');
        return;
    }

    const subcategories = subcategoriesInput
        ? subcategoriesInput.split(',').map(s => s.trim()).filter(s => s)
        : ['General'];

    APP_STATE.categories[categoryName] = subcategories;
    saveToLocalStorage();

    document.getElementById('newCategoryName').value = '';
    document.getElementById('newSubcategoryName').value = '';
    toggleCategoryForm();

    scheduleUIUpdate(() => updateUI());
}

function deleteCategory(categoryName) {
    if (!confirm(`Are you sure you want to delete the category "${categoryName}"? This will not delete existing expenses.`)) return;

    delete APP_STATE.categories[categoryName];
    saveToLocalStorage();
    scheduleUIUpdate(() => updateUI());
}

// UI Update Functions with batched DOM updates
function updateUI() {
    // Batch all UI updates together
    updateDateDisplay();
    updateCategoryDropdown();
    updateExpenseList();
    updateCategoryTotals();
    updateCategoryList();
}

function updateDateDisplay() {
    document.getElementById('currentDateDisplay').textContent = formatDisplayDate(APP_STATE.currentDate);
    document.getElementById('dateSelector').value = formatDate(APP_STATE.currentDate);
}

function updateCategoryDropdown() {
    const categorySelect = document.getElementById('category');
    const currentValue = categorySelect.value;

    // Performance: Use DocumentFragment
    const fragment = document.createDocumentFragment();
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select category...';
    fragment.appendChild(defaultOption);

    Object.keys(APP_STATE.categories).sort().forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        fragment.appendChild(option);
    });

    categorySelect.innerHTML = '';
    categorySelect.appendChild(fragment);

    if (currentValue && APP_STATE.categories[currentValue]) {
        categorySelect.value = currentValue;
    }
}

function updateExpenseList() {
    const currentDateStr = formatDate(APP_STATE.currentDate);
    const todaysExpenses = APP_STATE.expenses
        .filter(exp => exp.date === currentDateStr)
        .sort((a, b) => b.id - a.id);

    const expenseList = document.getElementById('expenseList');
    const noExpenses = document.getElementById('noExpenses');

    if (todaysExpenses.length === 0) {
        expenseList.innerHTML = '';
        noExpenses.classList.remove('hidden');
        return;
    }

    noExpenses.classList.add('hidden');

    // Performance: Use DocumentFragment for batch DOM updates
    const fragment = document.createDocumentFragment();

    todaysExpenses.forEach(expense => {
        const div = document.createElement('div');
        div.className = 'expense-item border border-gray-200 rounded-lg p-4 transition';
        div.innerHTML = `
            <div class="flex justify-between items-start">
                <div class="flex-1">
                    <div class="flex items-center gap-2 mb-1">
                        <span class="font-semibold text-lg text-gray-800">₹${expense.amount.toFixed(2)}</span>
                        <span class="text-sm text-gray-500">•</span>
                        <span class="text-sm font-medium text-blue-600">${escapeHtml(expense.category)}</span>
                    </div>
                    <div class="text-sm text-gray-600 mb-1">${escapeHtml(expense.subcategory)}</div>
                    <div class="text-sm text-gray-700">${escapeHtml(expense.description)}</div>
                </div>
                <div class="flex gap-2 ml-4">
                    <button data-action="edit" data-id="${expense.id}" class="action-btn text-blue-500 hover:text-blue-700 transition" aria-label="Edit expense">
                        <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button data-action="delete" data-id="${expense.id}" class="action-btn text-red-500 hover:text-red-700 transition" aria-label="Delete expense">
                        <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        `;
        fragment.appendChild(div);
    });

    // Single DOM update
    expenseList.innerHTML = '';
    expenseList.appendChild(fragment);
}

function updateCategoryTotals() {
    const currentDateStr = formatDate(APP_STATE.currentDate);
    const todaysExpenses = APP_STATE.expenses.filter(exp => exp.date === currentDateStr);

    const totals = {};
    let grandTotal = 0;

    todaysExpenses.forEach(expense => {
        if (!totals[expense.category]) {
            totals[expense.category] = 0;
        }
        totals[expense.category] += expense.amount;
        grandTotal += expense.amount;
    });

    const categoryTotalsDiv = document.getElementById('categoryTotals');

    if (Object.keys(totals).length === 0) {
        categoryTotalsDiv.innerHTML = '<div class="text-gray-500 text-sm">No expenses yet</div>';
    } else {
        // Performance: Use DocumentFragment
        const fragment = document.createDocumentFragment();

        Object.entries(totals)
            .sort((a, b) => b[1] - a[1])
            .forEach(([category, total]) => {
                const div = document.createElement('div');
                div.className = 'flex justify-between items-center py-2 border-b border-gray-100';
                div.innerHTML = `
                    <span class="text-sm font-medium text-gray-700">${escapeHtml(category)}</span>
                    <span class="text-sm font-semibold text-gray-800">₹${total.toFixed(2)}</span>
                `;
                fragment.appendChild(div);
            });

        categoryTotalsDiv.innerHTML = '';
        categoryTotalsDiv.appendChild(fragment);
    }

    document.getElementById('grandTotal').textContent = `₹${grandTotal.toFixed(2)}`;
}

function updateCategoryList() {
    const categoryListDiv = document.getElementById('categoryList');

    // Performance: Use DocumentFragment
    const fragment = document.createDocumentFragment();

    Object.entries(APP_STATE.categories)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .forEach(([category, subcategories]) => {
            const div = document.createElement('div');
            div.className = 'border border-gray-200 rounded-lg p-3';
            div.innerHTML = `
                <div class="flex justify-between items-start mb-2">
                    <span class="font-medium text-gray-800">${escapeHtml(category)}</span>
                    <button data-action="delete-category" data-category="${escapeHtml(category)}" class="text-red-500 hover:text-red-700 touch-target p-1" aria-label="Delete category" title="Delete ${escapeHtml(category)}">
                        <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
                <div class="text-xs text-gray-600">
                    ${subcategories.map(s => escapeHtml(s)).join(', ')}
                </div>
            `;
            fragment.appendChild(div);
        });

    categoryListDiv.innerHTML = '';
    categoryListDiv.appendChild(fragment);
}

// Security: Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

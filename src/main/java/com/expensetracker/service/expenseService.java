package com.expensetracker.service;

import com.expensetracker.dao.ExpenseDAO;
import com.expensetracker.model.Expense;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.List;

public class expenseService {
    private final ExpenseDAO expenseDAO = new ExpenseDAO();

    // Add expense
    public boolean addExpense(Expense expense) throws SQLException {

        if (expense.getAmount() == null ||
                expense.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Amount must be greater than zero");
        }

        if (expense.getUserId() <= 0 || expense.getCategoryId() <= 0) {
            throw new IllegalArgumentException("Invalid user or category ID");
        }

        if (expense.getExpenseDate() == null) {
            throw new IllegalArgumentException("Expense date is required");
        }

        return expenseDAO.addExpense(expense);
    }

    // Get expenses
    public List<Expense> getExpenses(int userId) throws SQLException {

        if (userId <= 0) {
            throw new IllegalArgumentException("Invalid user ID");
        }

        return expenseDAO.getExpensesByUserId(userId);
    }

    // Update expense
    public boolean updateExpense(Expense expense) throws SQLException {

        if (expense.getAmount() == null ||
                expense.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Invalid amount");
        }

        return expenseDAO.updateExpense(expense);
    }

    // Delete expense
    public boolean deleteExpense(int expenseId, int userId)
            throws SQLException {

        if (expenseId <= 0 || userId <= 0) {
            throw new IllegalArgumentException("Invalid ID");
        }

        return expenseDAO.deleteExpense(expenseId, userId);
    }
}

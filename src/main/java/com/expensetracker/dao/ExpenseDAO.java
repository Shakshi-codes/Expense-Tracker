package com.expensetracker.dao;

import com.expensetracker.model.Expense;
import com.expensetracker.util.DBConnection;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;


public class ExpenseDAO {
    //Create : Add a new expense
    public boolean addExpense(Expense expense) throws SQLException{
        String sql="Insert into expenses"+"(user_id, category_id, amount, description, expense_date, payment_method) " +
                "VALUES (?, ?, ?, ?, ?, ?)";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, expense.getUserId());
            ps.setInt(2, expense.getCategoryId());
            ps.setBigDecimal(3, expense.getAmount());
            ps.setString(4, expense.getDescription());
            ps.setDate(5, Date.valueOf(expense.getExpenseDate()));
            ps.setString(6, expense.getPaymentMethod());

            return ps.executeUpdate() > 0;
        }

    }

    // READ: Get all expenses of a user
    public List<Expense> getExpensesByUserId(int userId) throws SQLException {

        List<Expense> expenses = new ArrayList<>();

        String sql = "SELECT * FROM expenses WHERE user_id = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, userId);

            try (ResultSet rs = ps.executeQuery()) {

                while (rs.next()) {

                    Expense expense = new Expense(
                            rs.getInt("user_id"),
                            rs.getInt("category_id"),
                            rs.getBigDecimal("amount"),
                            rs.getString("description"),
                            rs.getDate("expense_date").toLocalDate(),
                            rs.getString("payment_method")
                    );

                    expense.setId(rs.getInt("id"));

                    expenses.add(expense);
                }
            }
        }

        return expenses;
    }

    // UPDATE: Update an existing expense
    public boolean updateExpense(Expense expense) throws SQLException {

        String sql = "UPDATE expenses SET amount = ?, description = ?, " +
                "category_id = ?, expense_date = ?, payment_method = ? " +
                "WHERE id = ? AND user_id = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setBigDecimal(1, expense.getAmount());
            ps.setString(2, expense.getDescription());
            ps.setInt(3, expense.getCategoryId());
            ps.setDate(4, Date.valueOf(expense.getExpenseDate()));
            ps.setString(5, expense.getPaymentMethod());
            ps.setInt(6, expense.getId());
            ps.setInt(7, expense.getUserId());

            return ps.executeUpdate() > 0;
        }
    }

    // DELETE: Delete an expense
    public boolean deleteExpense(int expenseId, int userId) throws SQLException {

        String sql = "DELETE FROM expenses WHERE id = ? AND user_id = ?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, expenseId);
            ps.setInt(2, userId);

            return ps.executeUpdate() > 0;
        }
    }


}

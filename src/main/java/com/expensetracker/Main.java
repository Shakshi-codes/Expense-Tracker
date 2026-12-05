
        package com.expensetracker;

import com.expensetracker.model.Expense;
import com.expensetracker.service.expenseService;

import java.sql.SQLException;
import java.util.List;

public class Main {
    public static void main(String[] args) {

        expenseService service = new expenseService();

        try {
            List<Expense> expenses = service.getExpenses(1);

            System.out.println("Your Expenses:");

            for (Expense e : expenses) {
                System.out.println("--------------------");
                System.out.println("ID: " + e.getId());
                System.out.println("Amount: " + e.getAmount());
                System.out.println("Description: " + e.getDescription());
                System.out.println("Category ID: " + e.getCategoryId());
                System.out.println("Date: " + e.getExpenseDate());
                System.out.println("Payment: " + e.getPaymentMethod());
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}

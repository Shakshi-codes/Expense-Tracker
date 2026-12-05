package com.expensetracker.model;




import java.math.BigDecimal;
import java.time.LocalDate;

public class Expense {

    private int id;
    private int userId;
    private int categoryId;
    private BigDecimal amount;
    private String description;
    private LocalDate expenseDate;
    private String paymentMethod;

    public Expense(int userId, int categoryId,
                   BigDecimal amount, String description,
                   LocalDate expenseDate, String paymentMethod) {

        this.userId = userId;
        this.categoryId = categoryId;
        this.amount = amount;
        this.description = description;
        this.expenseDate = expenseDate;
        this.paymentMethod = paymentMethod;
    }

    public int getId() {
        return id;
    }

    public int getUserId() {
        return userId;
    }

    public int getCategoryId() {
        return categoryId;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public String getDescription() {
        return description;
    }

    public LocalDate getExpenseDate() {
        return expenseDate;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setId(int id) {
        this.id = id;
    }
}

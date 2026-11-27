# Inventory Management System

A Flask-based Inventory Management System developed using Python, Flask, TiDB Cloud (MySQL-compatible), HTML, CSS, and JavaScript.

## 1. Project Overview

The Inventory Management System helps businesses manage products, customers, inventory, and sales orders through a web-based application.

It provides role-based access for Admin and Sales Users, along with inventory tracking, sales reporting, CSV imports, and REST API functionality.

## 2. Technologies Used

- Python
- Flask
- MySQL / TiDB Cloud
- Flask-SQLAlchemy
- Flask-Login
- Flask-Bcrypt
- Flask-Migrate
- HTML5
- CSS3
- JavaScript
- Bootstrap
- Pytest

## 3. Main Features

### User Management
- Admin and Sales User roles.
- Secure password hashing.
- Login authentication.
- Role-based access control.

### Customer Management
- Add and manage customers.
- Search and filter customers.
- Activate and deactivate customers.

### Product Management
- Add and manage products.
- Product search and category filtering.
- Product activation and deactivation.
- Product price and stock validation.

### Inventory Management
- Stock IN and OUT adjustments.
- Stock movement history.
- Prevention of negative stock.

### Sales Order Management
- Create orders with multiple products.
- Automatic subtotal and discount calculation.
- Draft, Confirmed, and Cancelled order statuses.
- Automatic stock deduction on confirmation.
- Stock restoration on cancellation.
- Sales User order ownership restrictions.

### Reports
- Dashboard.
- Customer Sales Summary.
- Product Sales Summary.
- Low Stock Report.
- Stock Movement History.

### CSV Import
- Bulk product import using CSV.
- Duplicate product code validation.
- Price, quantity, and status validation.
- All-or-nothing import handling.

### REST API
- Retrieve active products.
- Create sales orders.
- Retrieve order details.
- Confirm and cancel orders.
- Authentication and ownership checks.

## 4. Project Structure

```text
savyant_inventory/
│
├── app/
│   ├── routes/
│   ├── static/
│   ├── templates/
│   ├── __init__.py
│   ├── calculations.py
│   └── models.py
│
├── tests/
│   └── test_calculations.py
│
├── .env.example
├── .gitignore
├── AI_USAGE.md
├── assignment_queries.sql
├── config.py
├── create_admin.py
├── create_sales_user.py
├── invalid_sample_products.csv
├── sample_products.csv
├── requirements.txt
├── run.py
├── schema.sql
└── README.md
```

## 5. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd savyant_inventory
```

### Step 2: Create a Virtual Environment

```bash
python -m venv venv
```

Activate on Windows:

```powershell
venv\Scripts\Activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure the required environment variables, such as:

- SECRET_KEY
- DATABASE_URL

Use your own database credentials. Never upload your actual `.env` file to GitHub.

### Step 5: Configure the Database

Configure your TiDB Cloud or compatible MySQL database connection using the credentials and connection details provided by your database provider.

Make sure the database and required tables are available before starting the application.

Refer to `schema.sql` for the database schema.

### Step 6: Create Application Users

Run the user creation scripts:

```bash
python create_admin.py
python create_sales_user.py
```

Follow the prompts provided by the scripts.

### Step 7: Run the Application

```bash
python run.py
```

Open the application in your browser:

```text
http://127.0.0.1:5000
```

## 6. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve active products |
| POST | `/api/orders` | Create a sales order |
| GET | `/api/orders/<id>` | Retrieve order details |
| POST | `/api/orders/<id>/confirm` | Confirm an order |
| POST | `/api/orders/<id>/cancel` | Cancel an order |

API access requires authentication.

## 7. SQL Assignment Queries

The `assignment_queries.sql` file contains five SQL queries:

1. Top 3 customers by confirmed sales.
2. Top 3 products by confirmed quantity sold.
3. Customers who never placed an order.
4. Month-wise confirmed sales.
5. Products with stock below a specified threshold.

## 8. Automated Testing

Run automated tests using:

```bash
python -m pytest -v
```

The calculation module includes tests for:

- Valid calculations.
- Empty and missing items.
- Missing quantity and rate.
- Zero and negative quantities.
- Negative and invalid rates.

Automated test coverage currently focuses on the calculation module.

## 9. Sample CSV Files

- `sample_products.csv` – Valid sample product data.
- `invalid_sample_products.csv` – Invalid sample data for validation testing.

## 10. AI Usage Disclosure

Refer to `AI_USAGE.md` for information about AI tools used during development and the areas where development assistance was taken.

## 11. Security

- Credentials are stored in environment variables.
- Passwords are hashed.
- Role-based authorization is implemented.
- Sales Users can access only their own sales orders.
- Negative stock is prevented through inventory and order operations.
- Sensitive configuration files are excluded from version control.

## 12. Author

**Anuruddha Kumar Pandey**

Python Full Stack Developer
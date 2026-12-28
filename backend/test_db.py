import mysql.connector

connection = mysql.connector.connect (
    host = "localhost",
    user = "root",
    password = "Password@1",
    database = "kryptos_db",
)

if connection.is_connected():
    print("MySQL database connected successfully!")

connection.close()

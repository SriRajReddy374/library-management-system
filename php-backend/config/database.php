<?php
// config/database.php - Database configuration for PHP backend

class Database {
    private $host = "localhost";
    private $db_name = "library_management";
    private $username = "root";
    private $password = "";
    public $conn;

    // Get database connection
    public function getConnection() {
        $this->conn = null;

        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->exec("set names utf8");
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $exception) {
            echo "Connection error: " . $exception->getMessage();
        }

        return $this->conn;
    }
}

// MongoDB connection alternative
class MongoDB {
    private $host = "localhost";
    private $port = 27017;
    private $db_name = "library_management";
    public $client;
    public $db;

    public function getConnection() {
        try {
            $this->client = new MongoDB\Driver\Manager("mongodb://{$this->host}:{$this->port}");
            $this->db = $this->client->selectDatabase($this->db_name);
            return $this->db;
        } catch(Exception $e) {
            echo "MongoDB Connection error: " . $e->getMessage();
            return null;
        }
    }
}
?>

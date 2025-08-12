const mariadb = require('mariadb');
const pool = mariadb.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root', 
  database: 'client_order_system',
  port: 3306, // Default MariaDB port
  connectionLimit: 10 // Adjust based on your needs
});
module.exports = pool;
import { faker } from '@faker-js/faker';


import mysql from 'mysql2';

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Your_password_here',
  database: 'join_us'
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Error:', err.message);
    return;
  }

  console.log('✅ Connected to MySQL');

  connection.query('SELECT NOW()', (err, results) => {
    if (err) {
      console.error(err);
      return;
    }

    console.log(results);
    connection.end();
  });
});




/*<h4>The Code To INSERT 500 Random Users</h4><pre class="prettyprint linenums">/</pre>*/
var data = [];
for(var i = 0; i < 500; i++){
    data.push([
        faker.internet.email(),
        faker.date.past()
    ]);
}

var q = 'INSERT INTO users (email, created_at) VALUES ?';

connection.query(q, [data], function(err, result) {
  console.log(err);
  console.log(result);
});

connection.end();
// console.log(faker.date.past());

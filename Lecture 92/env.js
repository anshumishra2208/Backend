// process.env gives the aceess of environment variables

const db_userName = process.env.db_userName; // this is how we access environment variables
const db_password = process.env.db_password;
const NODE_env = process.env.NODE_env || "development";
console.log(db_userName);
console.log(db_password);
console.log(NODE_env);

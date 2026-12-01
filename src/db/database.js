const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database(path.join(__dirname, '..', '..', 'db', 'wiki_helldivers2.db'));
db.run('PRAGMA foreign_keys = ON;');

const allAsync = (sql, params = []) =>
  new Promise((res, rej) => db.all(sql, params, (err, rows) => (err ? rej(err) : res(rows))));

const getAsync = (sql, params = []) =>
  new Promise((res, rej) => db.get(sql, params, (err, row) => (err ? rej(err) : res(row))));

const runAsync = (sql, params = []) =>
  new Promise((res, rej) => db.run(sql, params, function (err) { err ? rej(err) : res(this); }));

module.exports = { db, allAsync, getAsync, runAsync };
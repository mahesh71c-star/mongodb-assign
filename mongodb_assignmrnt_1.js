 use school
switched to db school
school> db.students.insertMany([
|   {
|     "name": "Aarav",
|     "age": 21,
|     "dept": "CSE",
|     "marks": 85,
|     "skills": ["python", "mongodb"],
|     "city": "Hyderabad",
|     "fees": { "total": 50000, "paid": 30000 }
|   },
|   {
|     "name": "Diya",
|     "age": 22,
|     "dept": "ECE",
|     "marks": 72,
|     "skills": ["c", "verilog"],
|     "city": "Chennai",
|     "fees": { "total": 45000, "paid": 45000 }
|   },
|   {
|     "name": "Kabir",
|     "age": 20,
|     "dept": "CSE",
|     "marks": 91,
|     "skills": ["java", "sql", "mongodb"],
|     "city": "Hyderabad",
|     "fees": { "total": 50000, "paid": 50000 }
|   },
|   {
|     "name": "Meera",
|     "age": 23,
|     "dept": "MECH",
|     "marks": 64,
|     "skills": ["autocad"],
|     "city": "Pune",
|     "fees": { "total": 40000, "paid": 20000 }
|   },
|   {
|     "name": "Rohan",
|     "age": 21,
|     "dept": "CSE",
|     "marks": 78,
|     "skills": ["python", "sql"],
|     "city": "Chennai",
|     "fees": { "total": 50000, "paid": 40000 }
|   },
|   {
|     "name": "Sana",
|     "age": 22,
|     "dept": "ECE",
|     "marks": 88,
|     "skills": ["python", "matlab"],
|     "city": "Hyderabad",
|     "fees": { "total": 45000, "paid": 45000 }
|   }
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a86fee4a31f92e07aaad768'),
    '1': ObjectId('6a86fee4a31f92e07aaad769'),
    '2': ObjectId('6a86fee4a31f92e07aaad76a'),
    '3': ObjectId('6a86fee4a31f92e07aaad76b'),
    '4': ObjectId('6a86fee4a31f92e07aaad76c'),
    '5': ObjectId('6a86fee4a31f92e07aaad76d')
  }
}
school> db.departments.insertMany([
|
| { code: "CSE",
|
| fullName: "Computer Science",
|
| hod: "Dr. Rao" },
|
| { code: "ECE
|
| ", fullName: "Electronics",
|
| hod: "Dr. Iyer" },
|
| { code: "MECH
|
| ", fullName: "Mechanical",
|
| A
|
| hod: "Dr. Khan" }
|
| ])
school> db.departments.insertMany([
|
| { code: "CSE",
|
| fullName: "Computer Science",
|
| hod: "Dr. Rao" },
|
| { code: "ECE", fullName: "Electronics",
|
| hod: "Dr. Iyer" },
|
| { code: "MECH
|
| ", fullName: "Mechanical",
|
| A
|
| hod: "Dr. Khan" }
|
| ])
Uncaught:
SyntaxError: Unterminated string constant. (13:8)

  11 | hod: "Dr. Iyer" },
  12 |
> 13 | { code: "MECH
     |         ^
  14 |
  15 | ", fullName: "Mechanical",
  16 |

school> db.departments.insertMany([
|   {
|     code: "CSE",
|     fullName: "Computer Science",
|     hod: "Dr. Rao"
|   },
|   {
|     code: "ECE",
|     fullName: "Electronics",
|     hod: "Dr. Iyer"
|   },
|   {
|     code: "MECH",
|     fullName: "Mechanical",
|     hod: "Dr. Khan"
|   }
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a870086a31f92e07aaad76e'),
    '1': ObjectId('6a870086a31f92e07aaad76f'),
    '2': ObjectId('6a870086a31f92e07aaad770')
  }
}
school> db.students.find()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  }
]
school> db.students.insertOne(                                                                {                                                                                             name: "vikram",                                                                             age: 24,                                                                                    dept: "CSE",                                                                                marks:55                                                                                   }                                                                                             )
{
  acknowledged: true,
  insertedId: ObjectId('6a8701b3a31f92e07aaad771')
}
school> db.insertMany([                                                                       { name: "Anya",                                                                               age: 20,                                                                                    dept: "ECE",                                                                                marks: 69                                                                                  },                                                                                         {                                                                                             name: "Dev",                                                                                age: 21,                                                                                    dept: "MECH",                                                                               marks: 74                                                                                  }                                                                                            ] )
TypeError: db.insertMany is not a function
school> db.students.insertMany([                                                                       { name: "Anya",                                                                               age: 20,                                                                                    dept: "ECE",                                                                                marks: 69                                                                                  },                                                                                         {                                                                                             name: "Dev",                                                                                age: 21,                                                                                    dept: "MECH",                                                                               marks: 74                                                                                  }                                                                                            ] )
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a8702fba31f92e07aaad772'),
    '1': ObjectId('6a8702fba31f92e07aaad773')
  }
}
school> db.students.find()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find().pretty()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find().pretty()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find().pretty()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.findOne({dept: "CSE"})
{
  _id: ObjectId('6a83dd099a56f0fbad64da85'),
  name: 'Mahesh',
  age: 29,
  dept: 'CSE',
  fee: 200000
}
school> db.students.findOne({dept: "CSE"})
{
  _id: ObjectId('6a83dd099a56f0fbad64da85'),
  name: 'Mahesh',
  age: 29,
  dept: 'CSE',
  fee: 200000
}
school> db.students.findMany({dept: "CSE"})
TypeError: db.students.findMany is not a function
school> db.students.findMany({dept: "CSE"})
TypeError: db.students.findMany is not a function
school> db.students.find({ marks: { $gte:80 } })
[
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  }
]
school> db.students.find({ age: {$gt:20,  $lt:23 } })
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find({ dept: { $in: ["CSE", "ECE"] } } )
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  }
]
school> db.students.find({ $or: [ {marks: { $gt: 85 } }, { dept: "MECH" } ] } )
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find({ $and: [ {marks : { $gt:60 } }, { marks: { $lt: 80  }} ] })
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.insertOne({name: "prem", age: 23, dept: "ECE", marks: 80, city: "Hyderabad"})
{
  acknowledged: true,
  insertedId: ObjectId('6a870b8da31f92e07aaad774')
}
school> db.students.find()
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  },
  {
    _id: ObjectId('6a870b8da31f92e07aaad774'),
    name: 'prem',
    age: 23,
    dept: 'ECE',
    marks: 80,
    city: 'Hyderabad'
  }
]
school> db.students.find({dept: "CSE"})
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  }
]
school> db.students.find({city:"hyderabad"})
[
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  }
]
school> db.students.find( {city: "hyderabad" } )
[
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  }
]
school> db.students.find( {name: "Aarav"} )
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  }
]
school> db.students.find( {marks:{$gte:80} } )
[
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a870b8da31f92e07aaad774'),
    name: 'prem',
    age: 23,
    dept: 'ECE',
    marks: 80,
    city: 'Hyderabad'
  }
]
school> db.students.find({age:{$gte:20,$lt:23}})
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad773'),
    name: 'Dev',
    age: 21,
    dept: 'MECH',
    marks: 74
  }
]
school> db.students.find({dept:"CSE",city: "Hyderabad"})
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  }
]
school> db.students.find({}, { name: 1, marks: 1, _id: 0 })
[
  { name: 'Mahesh' },
  { marks: 85 },
  { name: 'Aarav', marks: 85 },
  { name: 'Diya', marks: 72 },
  { name: 'Kabir', marks: 91 },
  { name: 'Meera', marks: 64 },
  { name: 'Rohan', marks: 78 },
  { name: 'Sana', marks: 88 },
  { name: 'vikram', marks: 55 },
  { name: 'Anya', marks: 69 },
  { name: 'Dev', marks: 74 },
  { name: 'prem', marks: 80 }
]
school> db.students.find({ dept: { $in: ["CSE", "ECE"] } })
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad769'),
    name: 'Diya',
    age: 22,
    dept: 'ECE',
    marks: 72,
    skills: [ 'c', 'verilog' ],
    city: 'Chennai',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a8701b3a31f92e07aaad771'),
    name: 'vikram',
    age: 24,
    dept: 'CSE',
    marks: 55
  },
  {
    _id: ObjectId('6a8702fba31f92e07aaad772'),
    name: 'Anya',
    age: 20,
    dept: 'ECE',
    marks: 69
  },
  {
    _id: ObjectId('6a870b8da31f92e07aaad774'),
    name: 'prem',
    age: 23,
    dept: 'ECE',
    marks: 80,
    city: 'Hyderabad'
  }
]
school> db.students.find({ skills: "python" })
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  }
]
school> db.students.find({ skills: { $all: ["python", "sql"] } })
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76c'),
    name: 'Rohan',
    age: 21,
    dept: 'CSE',
    marks: 78,
    skills: [ 'python', 'sql' ],
    city: 'Chennai',
    fees: { total: 50000, paid: 40000 }
  }
]
school> db.students.find({ "fees.paid": { $lt: 40000 } })
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad768'),
    name: 'Aarav',
    age: 21,
    dept: 'CSE',
    marks: 85,
    skills: [ 'python', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 30000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76b'),
    name: 'Meera',
    age: 23,
    dept: 'MECH',
    marks: 64,
    skills: [ 'autocad' ],
    city: 'Pune',
    fees: { total: 40000, paid: 20000 }
  }
]
school> db.students.find().sort({ marks: -1 }).limit(3)
[
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76a'),
    name: 'Kabir',
    age: 20,
    dept: 'CSE',
    marks: 91,
    skills: [ 'java', 'sql', 'mongodb' ],
    city: 'Hyderabad',
    fees: { total: 50000, paid: 50000 }
  },
  {
    _id: ObjectId('6a86fee4a31f92e07aaad76d'),
    name: 'Sana',
    age: 22,
    dept: 'ECE',
    marks: 88,
    skills: [ 'python', 'matlab' ],
    city: 'Hyderabad',
    fees: { total: 45000, paid: 45000 }
  },
  {
    _id: ObjectId('6a83e2809a56f0fbad64da86'),
    city: 'hyderabad',
    marks: 85,
    fees: { total: 45000, paid: 40000 }
  }
]
school> db.students.distinct("city")
[ 'Chennai', 'Hyderabad', 'Pune', 'hyderabad' ]
school> db.students.updateOne({ name: "Meera" }, { $set: { marks: 70 } })
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
school> db.students.updateMany({ dept: "CSE" }, { $inc: { marks: 5 } })
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 5,
  modifiedCount: 5,
  upsertedCount: 0
}
school> db.students.updateMany({ dept: "CSE" }, { $addToSet: { skills: "git" } })
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 5,
  modifiedCount: 5,
  upsertedCount: 0
}
school> db.students.updateMany({ dept: "ECE" }, { $inc: { "fees.total": 2000 } })
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 4,
  modifiedCount: 4,
  upsertedCount: 0
}
school> db.students.find({ marks: { $lt: 60 } })
[
  {
    _id: ObjectId('6a83dd099a56f0fbad64da85'),
    name: 'Mahesh',
    age: 29,
    dept: 'CSE',
    fee: 200000,
    marks: 5,
    skills: [ 'git' ]
  }
]
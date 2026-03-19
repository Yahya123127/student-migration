# Student Migration API

פרויקט זה הוא מערכת Node.js המבצעת מיגרציה למסד נתונים MongoDB עבור אוסף סטודנטים.  
המערכת מאפשרת בדיקת סטטוס המיגרציה, הרצת מיגרציה, ביצוע Dry Run, ביצוע Rollback ושליחת דוח מיגרציה בדוא"ל.

---

## טכנולוגיות בשימוש

- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer
- Postman (לבדיקות API)

---

## מבנה הפרויקט

student-migration

src  
config  
db.js  

controllers  
migration.controller.js  

migrations  
addStudentDetails.js  

models  
Student.js  

routes  
migration.routes.js  

scripts  
seedStudents.js  

services  
email.service.js  

postman  

.env  
.env.example  
app.js  
server.js  
package.json  

---

# התקנת הפרויקט

יש להתקין את התלויות באמצעות הפקודה:

npm install

---

# הגדרת משתני סביבה

יש ליצור קובץ `.env` ולהגדיר את המשתנים הבאים:

MONGO_URI=mongodb://localhost:27017/student_migration_db  
PORT=3000  

EMAIL_HOST=smtp.gmail.com  
EMAIL_PORT=587  
EMAIL_USER=your_email@gmail.com  
EMAIL_PASS=your_app_password  
EMAIL_TO=recipient@example.com  

MIGRATION_SECRET=my-super-secret-key  

---

# הפעלת השרת

npm run dev

לאחר הפעלה השרת יפעל בכתובת:

http://localhost:3000

---

# יצירת נתוני בדיקה (Seed)

הפקודה הבאה יוצרת 50 סטודנטים במסד הנתונים:

npm run seed

---

# בדיקת סטטוס מיגרציה

GET /api/migrations/status

תגובה לדוגמה:

{
  "success": true,
  "data": {
    "total": 50,
    "migrated": 0,
    "pending": 50,
    "isComplete": false
  }
}

---

# הרצת מיגרציה

POST /api/migrations/run

Headers:

x-migration-secret: my-super-secret-key  
Content-Type: application/json  

Body:

{
  "dryRun": false
}

---

# Dry Run (בדיקה ללא שינוי נתונים)

{
  "dryRun": true
}

מציג כמה רשומות היו מתעדכנות ללא ביצוע בפועל.

---

# Rollback

מאפס את המיגרציה ומסיר את השדות שנוספו.

POST /api/migrations/rollback

Body:

{}

---

# שליחת דוח מיגרציה באימייל

בסיום המיגרציה המערכת שולחת דוח אוטומטי בדוא"ל הכולל:

- מספר רשומות כולל
- מספר רשומות שעודכנו
- מספר רשומות שדולגו
- מספר שגיאות
- זמן ביצוע

השליחה מתבצעת באמצעות Nodemailer ושרת SMTP של Gmail.

---

# בדיקות

הבדיקות בוצעו באמצעות Postman.

קובצי Postman נמצאים בתיקייה:

postman/

---

# אבטחה

הרצת המיגרציה מוגנת באמצעות Header:

x-migration-secret

רק בקשות הכוללות את הסוד הנכון יכולות להריץ מיגרציה או rollback.

---

# סיכום

המערכת מאפשרת:

- בדיקת מצב המיגרציה
- הרצת מיגרציה
- בדיקת Dry Run
- ביצוע Rollback
- שליחת דוח באימייל
- מנגנון בטיחות המונע הרצת מיגרציה כפולה

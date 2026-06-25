
## Tech Stack
* Programming Language: TypeScript
* FrontEnd: React, Tailwindcss, React Router
* Backend: Restful API, NodeJS, ExpressJS, CORS


project name: Restaurant Staff Ordering Management System

1. entities 
>User
name
email
password

>Food 
id
name
price
description
> Order
foods (Food[])
userId
totalPrice
status

2. Main features

1. Add/Update/Delete Food
2. View Food List 
3. add/update/delete Order
4. View All Orders
5. Sign Up/Login/Logout


//frontend flow

App.tsx
   ↓
Layout (Router setup)
   ↓
Route match happens
   ↓
ProtectedRoute 
   ↓
Page component (Home / Foods / Orders / Login)
   ↓
Child components (FoodList → FoodCard, etc.)






















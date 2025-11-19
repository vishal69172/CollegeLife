# Personalized Campus Portal Features

## Overview
The CampusLife portal now supports personalized student accounts where students can create accounts with their academic details and access customized information based on their profile.

## Student Profile Fields

When signing up, students must provide:
- **Full Name** - Student's complete name
- **Email** - Unique email address
- **Password** - Secure password
- **Roll Number** - Unique student roll number
- **Year** - Academic year (Year 1, 2, 3, or 4)
- **Branch** - Department/Branch (CSE, IT, CSE-AI&ML, ECE, ME, CE)
- **Section** - Section (A, B, C, or D)
- **Course** - Course name (e.g., B.Tech)

## Personalization Features

### 1. **Auto-Populated Timetable**
- When a student logs in, the timetable automatically displays their year and section
- No need to manually select year/section - it's set based on their profile
- Students can still manually change the selection if needed

### 2. **Personalized Dashboard**
- User info panel shows:
  - Name and email
  - Roll number
  - Year, Branch, Section, and Course
- All information is displayed in a clean, organized format

### 3. **Profile-Based Content**
- Timetable is automatically filtered to show relevant classes
- Future enhancements can include:
  - Branch-specific assignments
  - Course-specific events
  - Year-based notifications

## Backend Validation

The backend validates:
- All required fields are present
- Year must be one of: year1, year2, year3, year4
- Section must be one of: A, B, C, D
- Email uniqueness
- Roll number uniqueness

## API Endpoints

### Signup
```
POST /api/auth/signup
Body: {
  name, email, password, rollNo, year, branch, section, course
}
```

### Login
```
POST /api/auth/login
Body: { email, password }
Returns: User profile with all fields
```

### Verify Token
```
GET /api/auth/verify
Headers: Authorization: Bearer <token>
Returns: Complete user profile
```

## Usage Flow

1. **New Student Registration:**
   - Fill out signup form with all required fields
   - System validates and creates account
   - Student is automatically logged in
   - Timetable shows their year/section schedule

2. **Returning Student:**
   - Login with email and password
   - System verifies token and loads profile
   - Timetable auto-populates with their year/section
   - Personalized dashboard displays their information

3. **Logout:**
   - Clears session and resets to default view
   - Timetable returns to default year/section

## Future Enhancements

- Filter assignments by branch/course
- Show branch-specific events
- Year-based academic calendar
- Section-specific announcements
- Course-specific resources
- Branch-wise faculty information



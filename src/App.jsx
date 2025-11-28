import React from 'react'
import CourseList from './CourseList'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Courses — Drag & Drop Reorder</h1>
        <p>Drag any course and drop it to reorder the list. The updated order displays below.</p>
      </header>

      <main>
        <CourseList />
      </main>
    </div>
  )
}

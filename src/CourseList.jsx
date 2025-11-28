import React, { useState, useRef } from 'react'

const initialCourses = [
  { id: 'c1', title: 'Introduction to Web Development' },
  { id: 'c2', title: 'Data Structures & Algorithms' },
  { id: 'c3', title: 'Database Systems' },
  { id: 'c4', title: 'Operating Systems' },
  { id: 'c5', title: 'Machine Learning Basics' },
  // optional extras if you want more
  { id: 'c6', title: 'Software Engineering Principles' }
]

export default function CourseList() {
  const [courses, setCourses] = useState(initialCourses)
  const draggedIndexRef = useRef(null)
  const dragOverIndexRef = useRef(null)

  function onDragStart(e, index) {
    draggedIndexRef.current = index
    e.dataTransfer.effectAllowed = 'move'
    // For Firefox: set some data
    e.dataTransfer.setData('text/plain', String(index))
    e.currentTarget.classList.add('dragging')
  }

  function onDragEnd(e) {
    e.currentTarget.classList.remove('dragging')
    draggedIndexRef.current = null
    dragOverIndexRef.current = null
  }

  function onDragOver(e, index) {
    e.preventDefault() // necessary to allow drop
    dragOverIndexRef.current = index
    const listItems = document.querySelectorAll('.course-item')
    listItems.forEach((el, i) => el.classList.toggle('drag-over', i === index))
  }

  function onDrop(e, index) {
    e.preventDefault()
    const from = draggedIndexRef.current ?? Number(e.dataTransfer.getData('text/plain'))
    const to = index

    // cleanup visuals
    document.querySelectorAll('.course-item').forEach(el => el.classList.remove('drag-over', 'dragging'))

    if (from == null || to == null || from === to) {
      draggedIndexRef.current = null
      dragOverIndexRef.current = null
      return
    }

    setCourses(prev => {
      const copy = [...prev]
      const [moved] = copy.splice(from, 1)
      copy.splice(to, 0, moved)
      return copy
    })

    draggedIndexRef.current = null
    dragOverIndexRef.current = null
  }

  // Allow dropping at the end (if user drops below all items)
  function onListDragOver(e) {
    e.preventDefault()
    const list = e.currentTarget
    const rect = list.getBoundingClientRect()
    // if pointer is below the list's midpoint, highlight last slot
    const y = e.clientY - rect.top
    const middle = rect.height / 2
    const listItems = document.querySelectorAll('.course-item')
    listItems.forEach((el) => el.classList.remove('drag-over'))
    if (y > rect.height - 20 && listItems.length > 0) {
      listItems[listItems.length - 1].classList.add('drag-over-last')
    } else {
      listItems.forEach((el) => el.classList.remove('drag-over-last'))
    }
  }

  return (
    <section className="container">
      <div
        className="courses"
        onDragOver={onListDragOver}
        onDrop={(e) => {
          // if dropped on blank area at end, move to last position
          const from = draggedIndexRef.current ?? Number(e.dataTransfer.getData('text/plain'))
          if (from == null) return
          setCourses(prev => {
            const copy = [...prev]
            const [moved] = copy.splice(from, 1)
            copy.push(moved)
            return copy
          })
          document.querySelectorAll('.course-item').forEach(el => el.classList.remove('drag-over', 'drag-over-last', 'dragging'))
          draggedIndexRef.current = null
        }}
      >
        {courses.map((c, idx) => (
          <div
            key={c.id}
            className="course-item"
            draggable
            onDragStart={(e) => onDragStart(e, idx)}
            onDragEnd={onDragEnd}
            onDragOver={(e) => onDragOver(e, idx)}
            onDrop={(e) => onDrop(e, idx)}
            tabIndex={0}
            aria-grabbed="false"
            role="listitem"
          >
            <div className="drag-handle" aria-hidden>☰</div>
            <div className="course-title">
              <strong>{c.title}</strong>
              <div className="meta">ID: {c.id} • Position: {idx + 1}</div>
            </div>
          </div>
        ))}
      </div>

      <aside className="order-box">
        <h3>Updated order</h3>
        <ol>
          {courses.map((c, i) => <li key={c.id}>{c.title}</li>)}
        </ol>
      </aside>
    </section>
  )
}

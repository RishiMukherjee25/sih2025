import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

describe('App Routing and Authentication Flow', () => {
  test('renders landing page initially', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )
    expect(screen.getByText(/revolutionize your academic journey/i)).toBeInTheDocument()
  })

  test('navigates to login page', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    )
    expect(screen.getByText(/login/i)).toBeInTheDocument()
  })

  test('navigates to register page', () => {
    render(
      <MemoryRouter initialEntries={['/register']}>
        <App />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { name: /register/i })).toBeInTheDocument()
  })

  test('login with valid student credentials redirects to dashboard', async () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    )
    fireEvent.change(screen.getByPlaceholderText(/enter your username/i), { target: { value: 'student' } })
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), { target: { value: 'password' } })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    // Dashboard heading should appear after login
    await waitFor(() => {
      expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
    })
  })

  test('login with valid faculty credentials redirects to dashboard', async () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    )
    fireEvent.change(screen.getByPlaceholderText(/enter your username/i), { target: { value: 'faculty' } })
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), { target: { value: 'password' } })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
    })
  })

  test('login with valid admin credentials redirects to dashboard', async () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    )
    fireEvent.change(screen.getByPlaceholderText(/enter your username/i), { target: { value: 'admin' } })
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), { target: { value: 'password' } })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
    })
  })

  test('login with invalid credentials shows error', async () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    )
    fireEvent.change(screen.getByPlaceholderText(/enter your username/i), { target: { value: 'wrong' } })
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), { target: { value: 'wrong' } })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => {
      expect(screen.getByText(/invalid username or password/i)).toBeInTheDocument()
    })
  })

  test('register with valid data redirects to dashboard', async () => {
    render(
      <MemoryRouter initialEntries={['/register']}>
        <App />
      </MemoryRouter>
    )
    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'newuser' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } })
    fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: 'password123' } })
    fireEvent.click(screen.getByRole('button', { name: /register/i }))

    await waitFor(() => {
      expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
    })
  })

  test('register with mismatched passwords shows error', async () => {
    render(
      <MemoryRouter initialEntries={['/register']}>
        <App />
      </MemoryRouter>
    )
    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'newuser' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } })
    fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: 'different' } })
    fireEvent.click(screen.getByRole('button', { name: /register/i }))

    await waitFor(() => {
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument()
    })
  })

  test('navigates to dashboard after login', async () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <App />
      </MemoryRouter>
    )
    // Should redirect to landing page if not authenticated
    expect(screen.getByText(/get started/i)).toBeInTheDocument()
  })

  test('navigates to activities page after login', async () => {
    render(
      <MemoryRouter initialEntries={['/activities']}>
        <App />
      </MemoryRouter>
    )
    // Should redirect to landing page if not authenticated
    expect(screen.getByText(/get started/i)).toBeInTheDocument()
  })

  test('navigates to analytics page after login', async () => {
    render(
      <MemoryRouter initialEntries={['/analytics']}>
        <App />
      </MemoryRouter>
    )
    // Should redirect to landing page if not authenticated
    expect(screen.getByText(/get started/i)).toBeInTheDocument()
  })

  test('navigates to faculty page after login', async () => {
    render(
      <MemoryRouter initialEntries={['/faculty']}>
        <App />
      </MemoryRouter>
    )
    // Should redirect to landing page if not authenticated
    expect(screen.getByText(/get started/i)).toBeInTheDocument()
  })

  test('navigates to portfolio page after login', async () => {
    render(
      <MemoryRouter initialEntries={['/portfolio']}>
        <App />
      </MemoryRouter>
    )
    // Should redirect to landing page if not authenticated
    expect(screen.getByText(/get started/i)).toBeInTheDocument()
  })
})

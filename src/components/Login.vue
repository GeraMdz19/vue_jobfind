<template>
  <div class="login-page">
    <div class="login-card">
      <!-- Logo -->
      <div class="logo">
        <svg class="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="2.2"/>
          <line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <span class="logo-text">JOBFIND</span>
      </div>

      <!-- Título -->
      <h1 class="title">Iniciar Sesión</h1>

      <!-- Formulario -->
      <form class="form" @submit.prevent="handleSubmit">
        <div class="field">
          <label for="email">Correo electrónico</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="ejemplo@correo.com"
            required
          />
        </div>

        <div class="field">
          <label for="password">Contraseña</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>

        <a href="#" class="forgot-link">¿Olvidaste tu contraseña?</a>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Ingresando...' : 'Ingresar' }}
        </button>

        <button type="button" class="btn btn-outline" @click="goToRegister">
          Crear cuenta
        </button>
      </form>

      <!-- Footer -->
      <p class="footer">Derechos Reservados © 2025 - JobFind</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
// Si usas vue-router, descomenta la siguiente línea:
// import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const loading = ref(false)

// const router = useRouter()

async function handleSubmit() {
  loading.value = true
  try {
    // Aquí va tu lógica de autenticación (API call, store, etc.)
    console.log('Login con:', email.value, password.value)

    const usuario = await authStore.login(email.value, password.value)
    if (usuario) {
      router.push('/home')}
  } catch (error) {
    console.error('Error al iniciar sesión:', error)
  } finally {
    loading.value = false
  }
}

function goToRegister() {
  // router.push('/registro')
  console.log('Ir a registro')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  padding: 24px;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

.login-card {
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 32px;
  color: #1B3F91;
}

.logo-icon {
  width: 22px;
  height: 22px;
}

.logo-text {
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: 0.5px;
}

/* Título */
.title {
  color: #1B3F91;
  font-weight: 800;
  font-size: 2.2rem;
  margin: 0 0 40px 0;
  text-align: center;
}

/* Formulario */
.form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 0.85rem;
  color: #374151;
  font-weight: 600;
}

.field input {
  padding: 12px 14px;
  border: 1.5px solid #D1D5DB;
  border-radius: 10px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s ease;
}

.field input:focus {
  border-color: #4FA8E0;
}

.forgot-link {
  align-self: flex-end;
  font-size: 0.82rem;
  color: #4FA8E0;
  text-decoration: none;
  margin-top: -8px;
}

.forgot-link:hover {
  text-decoration: underline;
}

/* Botones */
.btn {
  padding: 13px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  border: none;
  transition: transform 0.15s ease, opacity 0.2s ease;
  margin-top: 6px;
}

.btn:active {
  transform: scale(0.98);
}

.btn-primary {
  background: #4FA8E0;
  color: #ffffff;
}

.btn-primary:hover {
  opacity: 0.92;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-outline {
  background: #ffffff;
  color: #1B3F91;
  border: 1.5px solid #1B3F91;
}

.btn-outline:hover {
  background: #F3F6FC;
}

/* Footer */
.footer {
  margin-top: 48px;
  font-size: 0.7rem;
  color: #9CA3AF;
  text-align: center;
}
</style>
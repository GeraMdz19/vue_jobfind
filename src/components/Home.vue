<template>
  <div class="home-page">
    <!-- Header -->
    <header class="header">
      <div class="logo">
        <svg class="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="2.2"/>
          <line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <span class="logo-text">JOBFIND</span>
      </div>

      <div class="header-icons">
        <svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="4" y1="7" x2="20" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <line x1="4" y1="17" x2="20" y2="17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="2"/>
          <line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
    </header>

    <!-- Sección -->
    <main class="content">
      <h2 class="section-title">Más Recientes...</h2>

      <div v-if="loading" class="state-msg">Cargando publicaciones...</div>
      <div v-else-if="publicaciones.length === 0" class="state-msg">
        Aún no hay publicaciones disponibles.
      </div>

      <div v-else class="cards">
        <article v-for="pub in publicaciones" :key="pub.id" class="card">
          <div class="card-header">
            <img :src="pub.logo" :alt="pub.empresa" class="company-logo" />
            <div class="card-header-text">
              <div class="company-row">
                <span class="company-name">{{ pub.empresa }}</span>
                <svg v-if="pub.verificada" class="verified-icon" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#22C55E"/>
                  <path d="M8 12.5l2.5 2.5L16 9.5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="puesto">{{ pub.puesto }}</span>
            </div>
          </div>

          <p class="descripcion">
            {{ truncar(pub.descripcion) }}
            <a href="#" class="leer-mas" @click.prevent="verDetalle(pub)">
              Leer Más <span class="arrow">›</span>
            </a>
          </p>

          <img v-if="pub.imagen" :src="pub.imagen" :alt="pub.puesto" class="card-image" />
        </article>
      </div>
    </main>

    <!-- Bottom Nav -->
    <nav class="bottom-nav">
      <button class="nav-btn" @click="$emit('navigate', 'perfil')">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
          <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
      <button class="nav-btn" @click="$emit('navigate', 'inicio')">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 11l8-6 8 6v9a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1v-9z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        </svg>
      </button>
      <button class="nav-btn" @click="$emit('navigate', 'postulaciones')">
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="6" y="3" width="12" height="18" rx="1.5" stroke="currentColor" stroke-width="2"/>
          <line x1="9" y1="8" x2="15" y2="8" stroke="currentColor" stroke-width="1.5"/>
          <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" stroke-width="1.5"/>
        </svg>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const publicaciones = ref([])
const loading = ref(true)

// --- Reemplaza esta función por tu llamada real al backend ---
async function fetchPublicaciones() {
  loading.value = true
  try {
    // Ejemplo con API propia:
    // const res = await fetch('https://tu-backend.com/api/publicaciones')
    // publicaciones.value = await res.json()

    // --- Datos de ejemplo (mock) mientras conectas el backend ---
    publicaciones.value = [
      {
        id: 1,
        empresa: "McDonald's Playa del Carmen",
        puesto: 'Cajero/a',
        verificada: true,
        logo: 'https://placehold.co/60x60/DA291C/ffffff?text=M',
        descripcion:
          'Buscamos a una persona dinámica y con excelente actitud de servicio para unirse a nuestro equipo como cajero/a. El puesto consiste en atender a los clientes de manera eficiente y cordial, gestionar cobros en distintos métodos de pago, y mantener...',
        imagen: 'https://placehold.co/600x300/1a1a1a/ffffff?text=Restaurante',
      },
      {
        id: 2,
        empresa: 'OXXO',
        puesto: 'Asistente de Tienda',
        verificada: true,
        logo: 'https://placehold.co/60x60/E4032E/ffffff?text=OXXO',
        descripcion:
          'El asistente de tienda atiende a los clientes en mostrador, realiza cobros, acomoda mercancía, revisa caducidades y mantiene el área de trabajo limpia. Además, recibe productos de proveedores, participa en inventarios y asegura que la tienda se...',
        imagen: 'https://placehold.co/600x300/f5c518/1a1a1a?text=Tienda',
      },
    ]
  } catch (error) {
    console.error('Error al cargar publicaciones:', error)
  } finally {
    loading.value = false
  }
}

function truncar(texto, limite = 160) {
  if (!texto) return ''
  return texto.length > limite ? texto.slice(0, limite).trim() + '…' : texto
}

function verDetalle(pub) {
  console.log('Ver detalle de:', pub)
  // router.push(`/publicacion/${pub.id}`)
}

onMounted(fetchPublicaciones)
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.home-page {
  min-height: 100vh;
  background: #F4F6F8;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  padding-bottom: 76px;
}

/* Header */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  padding: 16px 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1B3F91;
}

.logo-icon {
  width: 20px;
  height: 20px;
}

.logo-text {
  font-weight: 800;
  font-size: 1.05rem;
  letter-spacing: 0.5px;
}

.header-icons {
  display: flex;
  gap: 16px;
  color: #1B3F91;
}

.icon {
  width: 22px;
  height: 22px;
  cursor: pointer;
}

/* Content */
.content {
  padding: 20px;
}

.section-title {
  color: #1B3F91;
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 16px 0;
}

.state-msg {
  text-align: center;
  color: #6B7280;
  padding: 40px 0;
  font-size: 0.9rem;
}

/* Cards */
.cards {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.card {
  background: #ffffff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.company-logo {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.card-header-text {
  display: flex;
  flex-direction: column;
}

.company-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.company-name {
  font-weight: 700;
  color: #1B3F91;
  font-size: 0.95rem;
}

.verified-icon {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.puesto {
  color: #374151;
  font-size: 0.85rem;
  font-weight: 500;
}

.descripcion {
  font-size: 0.85rem;
  line-height: 1.5;
  color: #4B5563;
  margin: 0 0 12px 0;
}

.leer-mas {
  color: #4FA8E0;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.leer-mas:hover {
  text-decoration: underline;
}

.arrow {
  font-weight: 700;
}

.card-image {
  width: 100%;
  border-radius: 12px;
  display: block;
  object-fit: cover;
  max-height: 200px;
}

/* Bottom Nav */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  border-top: 1px solid #E5E7EB;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 12px 0;
  z-index: 10;
}

.nav-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #1B3F91;
  padding: 6px;
}

.nav-btn svg {
  width: 24px;
  height: 24px;
}
</style>
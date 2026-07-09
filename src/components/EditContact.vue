<template>
  <div class="edit-contact">
    <p v-if="loading">Cargando datos...</p>

    <form v-else @submit.prevent="updateContact">
      <div class="form-group">
        <label for="name">Nombre</label>
        <input id="name" v-model="contact.name" type="text" required />
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="contact.email" type="email" required />
      </div>

      <div class="form-group">
        <label for="phone">Teléfono</label>
        <input id="phone" v-model="contact.phone" type="tel" />
      </div>

      <div class="form-group">
        <label for="designation">Cargo</label>
        <input id="designation" v-model="contact.designation" type="text" />
      </div>

      <button type="submit" :disabled="saving">
        {{ saving ? 'Guardando...' : 'Guardar cambios' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';
import { useRouter, useRoute } from 'vue-router';
import { useToast } from 'vue-toastification';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const contact = ref({
  name: '',
  email: '',
  phone: '',
  designation: '',
});

const loading = ref(false);
const saving = ref(false);

const getContactById = async () => {
  loading.value = true;
  try {
    const url = `http://localhost:5000/api/contacts/${route.params.id}`;
    const response = await axios.get(url);
    contact.value = response.data;
  } catch (error) {
    console.error(error);
    toast.error('No se pudo cargar el contacto');
  } finally {
    loading.value = false;
  }
};

const updateContact = async () => {
  saving.value = true;
  try {
    const url = `http://localhost:5000/api/contacts/${route.params.id}`;
    await axios.put(url, contact.value);
    toast.success('Contacto actualizado correctamente');
    router.push('/contacts'); // ajusta la ruta según tu app
  } catch (error) {
    console.error(error);
    toast.error('Error al actualizar el contacto');
  } finally {
    saving.value = false;
  }
};

onMounted(() => {
  getContactById();
});
</script>
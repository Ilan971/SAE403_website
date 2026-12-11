<template>
  <div class="max-w-4xl mx-auto space-y-6 animate-fade-in">
    <!-- Header with Back Button -->
    <div class="pb-6 border-b-[1.5px] border-[#141414] flex items-center justify-between gap-4">
      <div>
        <span class="neo-badge bg-[#EFEAD9] text-[#141414] mb-2">COMPTE PERSONNEL</span>
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">Mon Profil</h2>
        <p class="mt-1.5 text-sm text-[#524E46] font-medium">
          Vos informations personnelles et identifiants Bostocampus.
        </p>
      </div>
      <button @click="router.back()" class="neo-btn neo-btn-ghost px-3.5 py-2 text-xs font-mono uppercase" title="Retour">
        ← Retour
      </button>
    </div>

    <!-- Main Profile Card -->
    <div class="neo-card overflow-hidden bg-white">
      <!-- Top Studio Identity Banner -->
      <div class="px-6 py-8 sm:px-10 bg-[#EFEAD9] bg-studio-dots border-b-[1.5px] border-[#141414]">
        <div class="flex flex-col sm:flex-row items-center sm:items-center gap-6">
          <div
            class="h-24 w-24 rounded-xl border-[1.5px] border-[#141414] flex items-center justify-center font-mono text-3xl font-extrabold uppercase shadow-[4px_4px_0px_#141414] shrink-0"
            :class="roleAvatarClass"
          >
            {{ initials }}
          </div>
          <div class="text-center sm:text-left">
            <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-[#141414]">
              {{ authStore.user?.prenom }} {{ authStore.user?.nom }}
            </h3>
            <div class="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span class="neo-badge" :class="roleBadgeClass">{{ roleLabel }}</span>
              <span class="neo-badge bg-[#D8F3DC] text-[#1B4332]">Actif</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Profile Details -->
      <dl class="divide-y divide-[#DCD5C4]">
        <div class="py-5 px-6 sm:px-10 sm:grid sm:grid-cols-3 sm:gap-4 items-center">
          <dt class="font-mono text-xs font-semibold uppercase tracking-wider text-[#524E46]">Nom complet</dt>
          <dd class="mt-2 sm:mt-0 sm:col-span-2 text-sm font-bold text-[#141414]">
            <div v-if="isEditing" class="flex flex-col sm:flex-row gap-3">
              <input v-model="editForm.prenom" placeholder="Prénom" class="neo-input px-3.5 py-2 text-sm w-full sm:w-1/2 font-medium" />
              <input v-model="editForm.nom" placeholder="Nom" class="neo-input px-3.5 py-2 text-sm w-full sm:w-1/2 font-medium" />
            </div>
            <span v-else>{{ authStore.user?.prenom }} {{ authStore.user?.nom }}</span>
          </dd>
        </div>

        <div class="py-5 px-6 sm:px-10 sm:grid sm:grid-cols-3 sm:gap-4 items-center">
          <dt class="font-mono text-xs font-semibold uppercase tracking-wider text-[#524E46]">Adresse e-mail</dt>
          <dd class="mt-2 sm:mt-0 sm:col-span-2 text-sm font-bold text-[#141414]">
            <input v-if="isEditing" type="email" v-model="editForm.email" class="neo-input px-3.5 py-2 text-sm w-full sm:w-2/3 font-medium" />
            <span v-else class="font-mono text-sm font-medium">{{ authStore.user?.email }}</span>
          </dd>
        </div>

        <div v-if="isEditing" class="py-5 px-6 sm:px-10 sm:grid sm:grid-cols-3 sm:gap-4 items-center">
          <dt class="font-mono text-xs font-semibold uppercase tracking-wider text-[#524E46]">Nouveau mot de passe</dt>
          <dd class="mt-2 sm:mt-0 sm:col-span-2">
            <input
              type="password"
              v-model="editForm.password"
              placeholder="Laisser vide pour ne pas modifier"
              class="neo-input px-3.5 py-2 text-sm w-full sm:w-2/3 font-medium"
            />
          </dd>
        </div>

        <div v-if="!isEditing" class="py-5 px-6 sm:px-10 sm:grid sm:grid-cols-3 sm:gap-4 items-center">
          <dt class="font-mono text-xs font-semibold uppercase tracking-wider text-[#524E46]">ID Utilisateur</dt>
          <dd class="mt-2 sm:mt-0 sm:col-span-2">
            <span class="font-mono text-xs font-semibold text-[#141414] bg-[#F6F3EA] border-[1.5px] border-[#141414] px-3 py-1.5 rounded-md inline-block">
              #{{ authStore.user?.id || 'N/A' }}
            </span>
          </dd>
        </div>
      </dl>

      <!-- Action Buttons -->
      <div class="px-6 py-5 sm:px-10 bg-[#EFEAD9] border-t-[1.5px] border-[#141414] flex flex-row-reverse gap-3">
        <template v-if="!isEditing">
          <button @click="startEditing" class="neo-btn neo-btn-primary px-6 py-2.5 text-sm">
            Modifier mes informations
          </button>
        </template>
        <template v-else>
          <button @click="saveProfile" :disabled="isSaving" class="neo-btn neo-btn-sage px-6 py-2.5 text-sm">
            {{ isSaving ? 'Enregistrement...' : 'Enregistrer' }}
          </button>
          <button @click="cancelEditing" class="neo-btn neo-btn-ghost px-5 py-2.5 text-sm">
            Annuler
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';
import { toast } from 'vue3-toastify';

const router = useRouter();
const authStore = useAuthStore();

const isEditing = ref(false);
const isSaving = ref(false);

const editForm = ref({
  prenom: '',
  nom: '',
  email: '',
  password: ''
});

const initials = computed(() => {
  const p = authStore.user?.prenom?.[0] || '';
  const n = authStore.user?.nom?.[0] || '';
  return (p + n).toUpperCase() || 'U';
});

const roleLabel = computed(() => {
  if (authStore.user?.role === 'ROLE_ADMIN') return 'Administrateur';
  if (authStore.user?.role === 'ROLE_PROF') return 'Enseignant';
  return 'Étudiant';
});

const roleAvatarClass = computed(() => {
  if (authStore.user?.role === 'ROLE_ADMIN') return 'bg-[#F4C430] text-[#141414]';
  if (authStore.user?.role === 'ROLE_PROF') return 'bg-[#2D6A4F] text-white';
  return 'bg-[#E76F51] text-white';
});

const roleBadgeClass = computed(() => {
  if (authStore.user?.role === 'ROLE_ADMIN') return 'bg-[#F4C430] text-[#141414]';
  if (authStore.user?.role === 'ROLE_PROF') return 'bg-[#2D6A4F] text-white';
  return 'bg-[#FFE5DC] text-[#9B2226]';
});

const startEditing = () => {
  editForm.value = {
    prenom: authStore.user?.prenom || '',
    nom: authStore.user?.nom || '',
    email: authStore.user?.email || '',
    password: ''
  };
  isEditing.value = true;
};

const cancelEditing = () => {
  isEditing.value = false;
};

const saveProfile = async () => {
  if (!editForm.value.prenom || !editForm.value.nom || !editForm.value.email) {
    toast.error("Veuillez remplir tous les champs obligatoires.");
    return;
  }

  try {
    isSaving.value = true;
    const res = await api.put('/users/profile/me', editForm.value);

    const updatedUser = res.data;
    authStore.user.prenom = updatedUser.prenom;
    authStore.user.nom = updatedUser.nom;
    authStore.user.email = updatedUser.email;

    localStorage.setItem('user', JSON.stringify(authStore.user));

    toast.success("Profil mis à jour avec succès.");
    isEditing.value = false;
  } catch (error) {
    console.error(error);
    toast.error(error.response?.data?.message || "Erreur lors de la mise à jour.");
  } finally {
    isSaving.value = false;
  }
};
</script>

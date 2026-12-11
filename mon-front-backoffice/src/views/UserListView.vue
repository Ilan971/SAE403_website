<template>
  <div class="space-y-6 relative max-w-7xl mx-auto">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b-[1.5px] border-[#141414]">
      <div>
        <span class="neo-badge bg-[#F4C430] text-[#141414] mb-2">ADMINISTRATION</span>
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">Comptes Utilisateurs</h2>
        <p class="mt-1.5 text-sm text-[#524E46] font-medium">
          Gérez les professeurs, administrateurs et étudiants de la plateforme.
        </p>
      </div>
      <div>
        <button @click="openCreateModal" class="neo-btn neo-btn-primary px-5 py-2.5 text-sm">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nouveau compte
        </button>
      </div>
    </div>

    <!-- Table Utilisateurs -->
    <div class="neo-card-flat overflow-hidden relative bg-white">
      <div v-if="isLoading || isProcessing" class="absolute inset-0 bg-[#F6F3EA]/80 z-10 flex items-center justify-center">
        <span class="neo-badge bg-[#F4C430] text-[#141414] px-4 py-2">CHARGEMENT...</span>
      </div>
      <div class="overflow-x-auto">
        <table class="min-w-full border-collapse">
          <thead>
            <tr class="bg-[#EFEAD9] border-b-[1.5px] border-[#141414] font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider">
              <th scope="col" class="py-3.5 px-6 text-left whitespace-nowrap">Identité</th>
              <th scope="col" class="py-3.5 px-6 text-left whitespace-nowrap">Email</th>
              <th scope="col" class="py-3.5 px-6 text-left whitespace-nowrap">Rôle</th>
              <th scope="col" class="py-3.5 px-6 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#DCD5C4] text-sm">
            <tr v-for="user in users" :key="user.id" class="hover:bg-[#FFFDF7] transition-colors">
              <td class="whitespace-nowrap py-4 px-6">
                <div class="flex items-center gap-3.5">
                  <div
                    class="h-9 w-9 shrink-0 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center font-mono font-bold text-xs"
                    :class="{
                      'bg-[#F4C430] text-[#141414]': user.role === 'ROLE_ADMIN',
                      'bg-[#D8F3DC] text-[#1B4332]': user.role === 'ROLE_PROF',
                      'bg-[#FFE5DC] text-[#141414]': user.role === 'ROLE_USER'
                    }"
                  >
                    {{ user.prenom.charAt(0).toUpperCase() }}{{ user.nom.charAt(0).toUpperCase() }}
                  </div>
                  <div class="font-bold text-[#141414]">{{ user.prenom }} {{ user.nom }}</div>
                </div>
              </td>
              <td class="whitespace-nowrap px-6 py-4 font-mono text-xs text-[#524E46]">
                {{ user.email }}
              </td>
              <td class="whitespace-nowrap px-6 py-4">
                <span
                  class="neo-badge"
                  :class="{
                    'bg-[#FFF5CF] text-[#141414]': user.role === 'ROLE_ADMIN',
                    'bg-[#D8F3DC] text-[#1B4332]': user.role === 'ROLE_PROF',
                    'bg-[#FFE5DC] text-[#9B2226]': user.role === 'ROLE_USER'
                  }"
                >
                  {{ user.role === 'ROLE_ADMIN' ? 'Admin' : user.role === 'ROLE_PROF' ? 'Professeur' : 'Étudiant' }}
                </span>
              </td>
              <td class="whitespace-nowrap py-4 px-6 text-right font-mono text-xs font-semibold space-x-4">
                <button @click="openEditModal(user)" class="text-[#141414] hover:underline decoration-2 decoration-[#F4C430] underline-offset-4 cursor-pointer">
                  Modifier
                </button>
                <span v-if="user.id === authStore.user?.id" class="inline-block px-2 py-0.5 rounded bg-[#EFEAD9] border border-[#DCD5C4] text-[#787268]">
                  Vous
                </span>
                <button v-else @click="deleteUser(user.id)" class="text-[#9B2226] hover:underline decoration-2 decoration-[#E76F51] underline-offset-4 cursor-pointer">
                  Supprimer
                </button>
              </td>
            </tr>
            <tr v-if="!isLoading && users.length === 0">
              <td colspan="4" class="px-6 py-12 text-center text-sm font-medium text-[#524E46]">
                Aucun utilisateur inscrit.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Form -->
    <Teleport to="body">
      <div v-if="showModal" class="relative z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-[#141414]/50 transition-opacity"></div>
        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div class="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <div class="neo-card overflow-hidden text-left sm:my-8 sm:w-full sm:max-w-md bg-white">
              <div class="bg-[#EFEAD9] px-6 py-4 border-b-[1.5px] border-[#141414] flex justify-between items-center">
                <h3 class="font-display text-lg font-bold text-[#141414]" id="modal-title">
                  {{ isEditing ? 'Modifier le compte' : 'Créer un compte' }}
                </h3>
                <button @click="closeModal" class="w-8 h-8 rounded-lg border-[1.5px] border-[#141414] bg-white hover:bg-[#F6F3EA] flex items-center justify-center text-[#141414] cursor-pointer">
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>

              <form @submit.prevent="submitForm">
                <div class="px-6 py-6 space-y-4">
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label for="prenom" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Prénom</label>
                      <input type="text" id="prenom" v-model="formData.prenom" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" />
                    </div>
                    <div>
                      <label for="nom" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Nom</label>
                      <input type="text" id="nom" v-model="formData.nom" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" />
                    </div>
                  </div>

                  <div>
                    <label for="email" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Email</label>
                    <input type="email" id="email" v-model="formData.email" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" />
                  </div>

                  <div>
                    <label for="password" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">
                      Mot de passe <span class="normal-case font-sans text-[#787268] font-normal" v-if="isEditing">(laisser vide pour garder)</span>
                    </label>
                    <input type="password" id="password" v-model="formData.password" :required="!isEditing" class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" />
                  </div>

                  <div>
                    <label for="role" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Rôle d'accès</label>
                    <select id="role" v-model="formData.role" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-semibold">
                      <option value="ROLE_USER">Étudiant (Accès au portail étudiant)</option>
                      <option value="ROLE_PROF">Professeur (Gestion des SAE)</option>
                      <option value="ROLE_ADMIN">Administrateur (Gestion des comptes)</option>
                    </select>
                  </div>

                  <div v-if="formError" class="text-sm font-semibold text-[#9B2226] bg-[#FFE5DC] p-3 rounded-lg border-[1.5px] border-[#141414]">
                    {{ formError }}
                  </div>
                </div>
                <div class="bg-[#EFEAD9] px-6 py-4 border-t-[1.5px] border-[#141414] flex flex-row-reverse gap-3">
                  <button type="submit" :disabled="isSaving" class="neo-btn neo-btn-primary px-5 py-2.5 text-sm">
                    <span v-if="isSaving">Envoi...</span>
                    <span v-else>{{ isEditing ? 'Mettre à jour' : 'Créer le compte' }}</span>
                  </button>
                  <button type="button" @click="closeModal" class="neo-btn neo-btn-ghost px-5 py-2.5 text-sm">
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'vue3-toastify';

const authStore = useAuthStore();

const users = ref([]);
const isLoading = ref(true);
const isProcessing = ref(false);

const showModal = ref(false);
const isEditing = ref(false);
const isSaving = ref(false);
const formError = ref('');
const editingId = ref(null);

const formData = ref({
  nom: '',
  prenom: '',
  email: '',
  password: '',
  role: 'ROLE_USER'
});

const loadUsers = async () => {
  try {
    const response = await api.get('/users');
    users.value = response.data || [];
  } catch (error) {
    if (error.response?.status === 403) {
      toast.error("Accès refusé. Rôle Administrateur requis.");
    } else {
      console.error('Erreur API Users:', error);
    }
  } finally {
    isLoading.value = false;
    isProcessing.value = false;
  }
};

onMounted(() => {
  loadUsers();
});

const openCreateModal = () => {
  isEditing.value = false;
  editingId.value = null;
  formError.value = '';
  formData.value = { nom: '', prenom: '', email: '', password: '', role: 'ROLE_USER' };
  showModal.value = true;
};

const openEditModal = (user) => {
  isEditing.value = true;
  editingId.value = user.id;
  formError.value = '';
  formData.value = { ...user, password: '' };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const submitForm = async () => {
  isSaving.value = true;
  formError.value = '';
  try {
    const payload = { ...formData.value };
    if (isEditing.value && !payload.password) {
      delete payload.password;
    }

    if (isEditing.value) {
      await api.put(`/users/${editingId.value}`, payload);
      toast.success("Compte mis à jour avec succès");
    } else {
      await api.post('/users', payload);
      toast.success("Compte créé avec succès");
    }

    closeModal();
    isProcessing.value = true;
    await loadUsers();
  } catch (error) {
    console.error('Erreur sauvegarde utilisateur:', error);
    formError.value = error.response?.data?.message || "Erreur lors de la sauvegarde du compte.";
  } finally {
    isSaving.value = false;
  }
};

const deleteUser = async (id) => {
  if (!confirm("Attention, cela supprimera cet utilisateur du système de façon permanente. Confirmer ?")) return;
  isProcessing.value = true;
  try {
    await api.delete(`/users/${id}`);
    toast.success("Compte supprimé avec succès");
    await loadUsers();
  } catch (error) {
    console.error('Erreur suppression:', error);
    toast.error(error.response?.data?.message || "Erreur lors de la suppression.");
    isProcessing.value = false;
  }
};
</script>

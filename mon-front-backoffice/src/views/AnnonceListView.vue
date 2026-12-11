<template>
  <div class="space-y-6 relative">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b-[1.5px] border-[#141414]">
      <div>
        <span class="neo-badge bg-[#EFEAD9] text-[#141414] mb-2">TABLEAU D'AFFICHAGE</span>
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">Annonces & Messages</h2>
        <p class="mt-1.5 text-sm text-[#524E46] font-medium">
          Consultez et gérez les annonces liées aux différents projets SAE.
        </p>
      </div>
      <div v-if="canManageAnnonces">
        <button @click="openCreateModal" class="neo-btn neo-btn-primary px-5 py-2.5 text-sm">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Publier une annonce
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="neo-card-flat overflow-hidden relative bg-white">
      <div v-if="isLoading || isProcessing" class="absolute inset-0 bg-[#F6F3EA]/80 z-10 flex items-center justify-center">
        <span class="neo-badge bg-[#F4C430] text-[#141414] px-4 py-2">CHARGEMENT...</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-[#EFEAD9] border-b-[1.5px] border-[#141414] text-[#524E46] font-mono text-[11px] font-semibold uppercase tracking-wider">
              <th scope="col" class="py-3.5 px-6">Date & Auteur</th>
              <th scope="col" class="py-3.5 px-6">Message</th>
              <th scope="col" class="py-3.5 px-6">Projet (SAE)</th>
              <th v-if="canManageAnnonces" scope="col" class="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#DCD5C4] text-sm">
            <tr v-for="annonce in annonces" :key="annonce.id" class="hover:bg-[#FFFDF7] transition-colors">
              <td class="py-4 px-6 whitespace-nowrap">
                <div class="font-mono text-xs font-bold text-[#141414] tabular-nums">
                  {{ new Date(annonce.datePublication).toLocaleDateString('fr-FR') }}
                </div>
                <div class="inline-block mt-1.5 font-mono text-[11px] text-[#524E46] bg-[#F6F3EA] border border-[#DCD5C4] px-2 py-0.5 rounded">
                  Par {{ annonce.user ? annonce.user.prenom + ' ' + annonce.user.nom : 'Auteur inconnu' }}
                </div>
              </td>
              <td class="py-4 px-6 max-w-md">
                <div class="font-display font-bold text-[#141414] text-base leading-snug mb-1">{{ annonce.titre }}</div>
                <div class="text-sm text-[#524E46] line-clamp-2" :title="annonce.contenu">{{ annonce.contenu }}</div>
              </td>
              <td class="py-4 px-6">
                <router-link
                  v-if="annonce.sae"
                  :to="saeDetailLink(annonce.saeId)"
                  class="neo-badge bg-[#FFF5CF] text-[#141414] hover:bg-[#F4C430] transition-colors"
                >
                  {{ annonce.sae.titre }} →
                </router-link>
                <span v-else class="neo-badge bg-[#EFEAD9] text-[#787268]">SAE supprimée</span>
              </td>
              <td v-if="canManageAnnonces" class="py-4 px-6 text-right whitespace-nowrap font-mono text-xs font-semibold space-x-4">
                <button @click="openEditModal(annonce)" class="text-[#141414] hover:underline decoration-2 decoration-[#F4C430] underline-offset-4 cursor-pointer">
                  Modifier
                </button>
                <button @click="deleteAnnonce(annonce.id)" class="text-[#9B2226] hover:underline decoration-2 decoration-[#E76F51] underline-offset-4 cursor-pointer">
                  Supprimer
                </button>
              </td>
            </tr>
            <tr v-if="!isLoading && annonces.length === 0">
              <td :colspan="canManageAnnonces ? 4 : 3" class="px-6 py-16 text-center">
                <div class="w-12 h-12 mx-auto rounded-lg bg-[#EFEAD9] border-[1.5px] border-[#141414] flex items-center justify-center mb-4">
                  <svg class="h-6 w-6 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <p class="font-display text-base font-bold text-[#141414]">Boîte de réception vide</p>
                <p class="text-sm text-[#524E46] mt-1">Aucune annonce n'a été publiée.</p>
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
            <div class="neo-card overflow-hidden text-left sm:my-8 sm:w-full sm:max-w-xl bg-white">
              <div class="bg-[#EFEAD9] px-6 py-4 border-b-[1.5px] border-[#141414] flex justify-between items-center">
                <h3 class="font-display text-lg font-bold text-[#141414]" id="modal-title">
                  {{ isEditing ? 'Modifier le message' : 'Rédiger une annonce' }}
                </h3>
                <button @click="closeModal" class="w-8 h-8 rounded-lg border-[1.5px] border-[#141414] bg-white hover:bg-[#F6F3EA] flex items-center justify-center text-[#141414] cursor-pointer">
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>

              <form @submit.prevent="submitForm">
                <div class="px-6 py-6 space-y-5">
                  <div>
                    <label for="titre" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Sujet de l'annonce</label>
                    <input type="text" id="titre" v-model="formData.titre" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" placeholder="Titre clair et concis..." />
                  </div>

                  <div>
                    <label for="saeId" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Projet SAE rattaché</label>
                    <select id="saeId" v-model="formData.saeId" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-semibold">
                      <option value="" disabled>Sélectionnez un projet ciblé par l'annonce</option>
                      <option v-for="s in saesList" :key="s.id" :value="s.id">[{{ s.anneeUniversitaire }} - Semestre {{ s.semestre }}] {{ s.titre }}</option>
                    </select>
                  </div>

                  <div>
                    <label for="contenu" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Message / Contenu</label>
                    <textarea id="contenu" v-model="formData.contenu" rows="5" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" placeholder="Rédigez votre message à l'attention des étudiants ici..."></textarea>
                  </div>

                  <div v-if="formError" class="text-sm font-semibold text-[#9B2226] bg-[#FFE5DC] border-[1.5px] border-[#141414] p-3.5 rounded-lg flex items-center gap-2">
                    <svg class="w-5 h-5 shrink-0 text-[#E76F51]" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                    <span>{{ formError }}</span>
                  </div>
                </div>
                <div class="bg-[#EFEAD9] px-6 py-4 border-t-[1.5px] border-[#141414] flex flex-row-reverse gap-3">
                  <button type="submit" :disabled="isSaving" class="neo-btn neo-btn-primary px-6 py-2.5 text-sm min-w-[140px]">
                    <span v-if="isSaving">Envoi...</span>
                    <span v-else>{{ isEditing ? 'Mettre à jour' : "Publier l'annonce" }}</span>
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
import { ref, onMounted, computed } from 'vue';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'vue3-toastify';

const authStore = useAuthStore();
const canManageAnnonces = computed(() =>
  authStore.user && (authStore.user.role === 'ROLE_ADMIN' || authStore.user.role === 'ROLE_PROF')
);

const saeDetailLink = (saeId) => {
  const role = authStore.user?.role;
  if (role === 'ROLE_ADMIN') return `/admin/sae/${saeId}`;
  if (role === 'ROLE_PROF') return `/teacher/sae/${saeId}`;
  return `/student/sae-detail/${saeId}`;
};

const annonces = ref([]);
const saesList = ref([]);
const isLoading = ref(true);
const isProcessing = ref(false);

const showModal = ref(false);
const isEditing = ref(false);
const isSaving = ref(false);
const formError = ref('');
const editingId = ref(null);

const formData = ref({
  titre: '',
  contenu: '',
  saeId: ''
});

const loadData = async () => {
  try {
    const [resAnnonces, resSaes] = await Promise.all([
      api.get('/annonces'),
      api.get('/sae')
    ]);
    annonces.value = resAnnonces.data.data || resAnnonces.data || [];
    saesList.value = resSaes.data.data || resSaes.data || [];

    annonces.value.sort((a, b) => new Date(b.datePublication) - new Date(a.datePublication));
  } catch (error) {
    console.error('Erreur API Annonces:', error);
  } finally {
    isLoading.value = false;
    isProcessing.value = false;
  }
};

onMounted(() => {
  loadData();
});

const openCreateModal = () => {
  isEditing.value = false;
  editingId.value = null;
  formError.value = '';
  formData.value = { titre: '', contenu: '', saeId: '' };
  showModal.value = true;
};

const openEditModal = (annonce) => {
  isEditing.value = true;
  editingId.value = annonce.id;
  formError.value = '';
  formData.value = {
    titre: annonce.titre,
    contenu: annonce.contenu,
    saeId: annonce.saeId || ''
  };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const submitForm = async () => {
  isSaving.value = true;
  formError.value = '';
  try {
    const payload = { ...formData.value, saeId: Number(formData.value.saeId) };
    if (isEditing.value) {
      await api.put(`/annonces/${editingId.value}`, payload);
      toast.success('Annonce mise à jour.');
    } else {
      await api.post('/annonces', payload);
      toast.success('Annonce publiée avec succès.');
    }
    closeModal();
    isProcessing.value = true;
    await loadData();
  } catch (error) {
    console.error('Erreur sauvegarde annonce:', error);
    formError.value = error.response?.data?.message || "Erreur de publication.";
  } finally {
    isSaving.value = false;
  }
};

const deleteAnnonce = async (id) => {
  if (!confirm("Voulez-vous vraiment retirer cette annonce ?")) return;
  isProcessing.value = true;
  try {
    await api.delete(`/annonces/${id}`);
    toast.success('Annonce supprimée.');
    await loadData();
  } catch (error) {
    console.error('Erreur suppression:', error);
    toast.error(error.response?.data?.message || 'Erreur lors de la suppression.');
    isProcessing.value = false;
  }
};
</script>

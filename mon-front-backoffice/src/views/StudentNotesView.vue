<template>
  <div class="space-y-6">
    <div class="sm:flex sm:items-center sm:justify-between mb-8">
      <div>
        <h2 class="text-3xl font-extrabold text-white tracking-tight">Mes Notes & Appréciations</h2>
        <p class="mt-2 text-sm text-gray-400">Consultez l'historique de vos évaluations pour chaque SAE.</p>
      </div>
    </div>

    <!-- Squelette de chargement -->
    <div v-if="isLoading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="h-24 bg-gray-800 rounded-xl animate-pulse"></div>
    </div>

    <!-- Liste des notes -->
    <div v-else-if="notes.length > 0" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <div v-for="note in notes" :key="note.id" class="bg-[#242931] border border-gray-700/50 rounded-2xl p-6 shadow-lg hover:border-gray-600 transition-colors flex flex-col h-full">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-lg font-bold text-white mb-1">{{ note.sae.titre }}</h3>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Semestre {{ note.sae.semestre }}
            </span>
          </div>
          <div class="flex flex-col items-end">
            <div class="flex items-baseline gap-1">
              <span class="text-3xl font-extrabold text-white">{{ note.valeur }}</span>
              <span class="text-gray-500 font-bold">/20</span>
            </div>
          </div>
        </div>

        <div class="flex-1 bg-[#1E232B] rounded-xl p-4 border border-gray-700/50 mt-2 mb-4 relative group">
          <p class="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Commentaire du professeur</p>
          <p class="text-sm text-gray-300 leading-relaxed min-h-[60px]">
            <span v-if="note.commentaire">{{ note.commentaire }}</span>
            <span v-else class="text-gray-500 italic">Aucun commentaire n'a été laissé pour ce travail.</span>
          </p>
        </div>

        <div class="mt-auto flex items-center justify-between border-t border-gray-700/50 pt-4">
          <div class="flex items-center gap-2">
            <div class="h-6 w-6 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-300">
              {{ note.prof.prenom.charAt(0) }}{{ note.prof.nom.charAt(0) }}
            </div>
            <span class="text-xs text-gray-400">Évalué par {{ note.prof.prenom }} {{ note.prof.nom }}</span>
          </div>
          <span class="text-xs font-medium text-gray-500">{{ formatDate(note.dateNotation) }}</span>
        </div>
      </div>
    </div>

    <!-- État vide -->
    <div v-else class="bg-[#242931] border border-gray-700/50 rounded-2xl p-12 text-center shadow-lg">
      <div class="w-20 h-20 mx-auto bg-gray-800 rounded-full flex items-center justify-center mb-4">
        <svg class="w-10 h-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 class="text-lg font-bold text-white mb-2">Aucune note pour le moment</h3>
      <p class="text-sm text-gray-400 max-w-sm mx-auto">
        Vos professeurs n'ont pas encore évalué vos travaux. Les notes et appréciations apparaîtront ici dès qu'elles seront disponibles.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';

const notes = ref([]);
const isLoading = ref(true);
const authStore = useAuthStore();

const loadNotes = async () => {
  isLoading.value = true;
  try {
    if (!authStore.user) return;
    const response = await api.get(`/notes/etudiant/${authStore.user.id}`);
    notes.value = response.data;
  } catch (error) {
    console.error('Erreur lors du chargement des notes:', error);
  } finally {
    isLoading.value = false;
  }
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('fr-FR', options);
};

onMounted(() => {
  loadNotes();
});
</script>

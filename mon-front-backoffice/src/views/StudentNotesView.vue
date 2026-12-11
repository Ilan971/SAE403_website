<template>
  <div class="space-y-7">
    <!-- Header -->
    <div class="pb-6 border-b-[1.5px] border-[#141414] flex flex-wrap items-end justify-between gap-4">
      <div>
        <span class="neo-badge bg-[#FFF5CF] text-[#141414] mb-2">RELEVÉ D'ÉVALUATIONS</span>
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">Mes Notes & Appréciations</h2>
        <p class="mt-1.5 text-sm text-[#524E46] font-medium">Consultez l'historique de vos évaluations pour chaque SAE.</p>
      </div>
      <div v-if="!isLoading && notes.length > 0" class="neo-card-sm px-4 py-2 bg-[#FFF5CF]">
        <span class="font-mono text-xs font-semibold text-[#524E46] uppercase mr-2">Notes reçues :</span>
        <span class="font-mono text-sm font-bold text-[#141414] tabular-nums">{{ notes.length }}</span>
      </div>
    </div>

    <!-- Squelette de chargement -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="neo-card-flat h-56 bg-[#EFEAD9] animate-pulse"></div>
    </div>

    <!-- Liste des notes -->
    <div v-else-if="notes.length > 0" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <article v-for="note in notes" :key="note.id" class="neo-card-sm p-6 flex flex-col h-full bg-white">
        <div class="flex justify-between items-start gap-4 mb-5">
          <div class="min-w-0">
            <span class="neo-badge bg-[#EFEAD9] text-[#141414] mb-2">
              Semestre {{ note.sae.semestre }}
            </span>
            <h3 class="font-display text-lg font-bold text-[#141414] leading-snug">{{ note.sae.titre }}</h3>
          </div>
          <div
            class="shrink-0 px-3 py-2 rounded-lg border-[1.5px] border-[#141414] shadow-[2px_2px_0px_#141414] text-center"
            :class="Number(note.valeur) >= 12 ? 'bg-[#D8F3DC] text-[#1B4332]' : (Number(note.valeur) >= 10 ? 'bg-[#FFF5CF] text-[#141414]' : 'bg-[#FFE5DC] text-[#9B2226]')"
          >
            <span class="font-mono text-2xl font-extrabold tabular-nums">{{ note.valeur }}</span>
            <span class="font-mono text-xs font-bold opacity-70">/20</span>
          </div>
        </div>

        <div class="flex-1 bg-[#F6F3EA] rounded-lg p-4 border-[1.5px] border-[#141414] mb-5">
          <p class="font-mono text-[10px] font-semibold text-[#524E46] uppercase tracking-wider mb-1.5">Commentaire du professeur</p>
          <p class="text-sm text-[#141414] leading-relaxed min-h-[56px]">
            <span v-if="note.commentaire">{{ note.commentaire }}</span>
            <span v-else class="text-[#787268] italic">Aucun commentaire n'a été laissé pour ce travail.</span>
          </p>
        </div>

        <div class="mt-auto flex items-center justify-between border-t border-[#DCD5C4] pt-4 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <div class="h-7 w-7 rounded-md bg-[#2D6A4F] text-white border border-[#141414] flex items-center justify-center font-mono text-[11px] font-bold shrink-0">
              {{ note.prof.prenom.charAt(0) }}{{ note.prof.nom.charAt(0) }}
            </div>
            <span class="text-[#524E46] font-semibold truncate">{{ note.prof.prenom }} {{ note.prof.nom }}</span>
          </div>
          <span class="font-mono text-[11px] text-[#787268] shrink-0">{{ formatDate(note.dateNotation) }}</span>
        </div>
      </article>
    </div>

    <!-- État vide -->
    <div v-else class="neo-card-flat p-14 text-center bg-white">
      <div class="w-14 h-14 mx-auto bg-[#EFEAD9] border-[1.5px] border-[#141414] rounded-xl flex items-center justify-center mb-4 shadow-[2px_2px_0px_#141414]">
        <svg class="w-7 h-7 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 class="font-display text-xl font-bold text-[#141414] mb-1.5">Aucune note pour le moment</h3>
      <p class="text-sm text-[#524E46] max-w-sm mx-auto">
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
